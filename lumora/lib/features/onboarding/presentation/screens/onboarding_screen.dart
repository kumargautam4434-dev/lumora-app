import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:glassmorphism/glassmorphism.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/constants/app_constants.dart';
import '../../../../core/router/app_router.dart';
import '../../../../core/theme/app_colors.dart';
import '../../domain/onboarding_state.dart';
import '../../providers/onboarding_provider.dart';
import '../widgets/animated_background.dart';
import '../widgets/lyra_chat_bubble.dart';
import '../widgets/typing_indicator.dart';
import '../widgets/user_chat_bubble.dart';

class OnboardingScreen extends ConsumerStatefulWidget {
  const OnboardingScreen({super.key});

  @override
  ConsumerState<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends ConsumerState<OnboardingScreen> {
  final TextEditingController _nameController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  final FocusNode _nameFocus = FocusNode();

  @override
  void dispose() {
    _nameController.dispose();
    _scrollController.dispose();
    _nameFocus.dispose();
    super.dispose();
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 350),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final state = ref.watch(onboardingProvider);
    final notifier = ref.read(onboardingProvider.notifier);

    // Navigate to dashboard when onboarding completes
    ref.listen<OnboardingState>(onboardingProvider, (prev, next) {
      if (next.step == OnboardingStep.complete &&
          prev?.step != OnboardingStep.complete) {
        Future.delayed(800.ms, () {
          if (mounted) context.go(AppRoutes.dashboard);
        });
      }
      // Auto-scroll on new messages
      if ((prev?.messages.length ?? 0) != next.messages.length ||
          prev?.isLyraTyping != next.isLyraTyping) {
        _scrollToBottom();
      }
    });

    return Scaffold(
      backgroundColor: Colors.black,
      resizeToAvoidBottomInset: true,
      body: Stack(
        children: [
          // ── Animated orb background ──────────────────────────────────────
          const AnimatedBackground(),

          // ── Main content ─────────────────────────────────────────────────
          SafeArea(
            child: Column(
              children: [
                _buildHeader(),
                Expanded(child: _buildChatList(state)),
                if (state.isLyraTyping) const TypingIndicator(),
                _buildInputArea(state, notifier),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // ── Header ────────────────────────────────────────────────────────────────

  Widget _buildHeader() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
      child: Row(
        children: [
          // Lyra avatar with glow ring
          Container(
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: AppColors.purple.withOpacity(0.6),
                  blurRadius: 14,
                  spreadRadius: 2,
                ),
              ],
            ),
            child: Container(
              width: 42,
              height: 42,
              decoration: const BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [AppColors.purple, AppColors.electricBlue],
                ),
              ),
              child: const Center(
                child: Text(
                  'L',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 18,
                  ),
                ),
              ),
            ),
          )
              .animate(onPlay: (c) => c.repeat(reverse: true))
              .scaleXY(begin: 1.0, end: 1.06, duration: 2.seconds, curve: Curves.easeInOut),

          const SizedBox(width: 12),

          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                AppConstants.lyraName,
                style: TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w700,
                  fontSize: 16,
                  letterSpacing: 0.3,
                ),
              ),
              Row(
                children: [
                  Container(
                    width: 7,
                    height: 7,
                    decoration: BoxDecoration(
                      color: AppColors.success,
                      shape: BoxShape.circle,
                      boxShadow: [
                        BoxShadow(
                          color: AppColors.success.withOpacity(0.7),
                          blurRadius: 6,
                        ),
                      ],
                    ),
                  )
                      .animate(onPlay: (c) => c.repeat(reverse: true))
                      .fadeIn(duration: 900.ms),
                  const SizedBox(width: 5),
                  Text(
                    'AI Study Companion',
                    style: TextStyle(
                      color: Colors.white.withOpacity(0.55),
                      fontSize: 12,
                    ),
                  ),
                ],
              ),
            ],
          ),

          const Spacer(),

          // LUMORA wordmark
          ShaderMask(
            shaderCallback: (bounds) => const LinearGradient(
              colors: [AppColors.purple, AppColors.electricBlue],
            ).createShader(bounds),
            child: const Text(
              'LUMORA',
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w900,
                fontSize: 14,
                letterSpacing: 2.5,
              ),
            ),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 600.ms).slideY(begin: -0.1, end: 0, duration: 600.ms);
  }

  // ── Chat list ─────────────────────────────────────────────────────────────

  Widget _buildChatList(OnboardingState state) {
    return ListView.builder(
      controller: _scrollController,
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 8),
      itemCount: state.messages.length,
      itemBuilder: (context, index) {
        final msg = state.messages[index];
        if (msg.isLyra) {
          return LyraChatBubble(message: msg.text, index: index);
        } else {
          return UserChatBubble(message: msg.text, index: index);
        }
      },
    );
  }

  // ── Input area — switches per step ────────────────────────────────────────

  Widget _buildInputArea(OnboardingState state, OnboardingNotifier notifier) {
    return AnimatedSwitcher(
      duration: 400.ms,
      transitionBuilder: (child, animation) => FadeTransition(
        opacity: animation,
        child: SlideTransition(
          position: Tween<Offset>(
            begin: const Offset(0, 0.15),
            end: Offset.zero,
          ).animate(animation),
          child: child,
        ),
      ),
      child: switch (state.step) {
        OnboardingStep.name => _buildNameInput(notifier),
        OnboardingStep.classLevel => _buildClassPicker(notifier),
        OnboardingStep.goals => _buildGoalsPicker(state, notifier),
        OnboardingStep.complete => const _CompleteWidget(),
        _ => const SizedBox.shrink(),
      },
    );
  }

  // ── Name input ────────────────────────────────────────────────────────────

  Widget _buildNameInput(OnboardingNotifier notifier) {
    return _InputPanel(
      key: const ValueKey('name'),
      child: Row(
        children: [
          Expanded(
            child: TextField(
              controller: _nameController,
              focusNode: _nameFocus,
              autofocus: true,
              style: const TextStyle(color: Colors.white, fontSize: 15),
              cursorColor: AppColors.purple,
              decoration: InputDecoration(
                hintText: 'Your name...',
                hintStyle: TextStyle(color: Colors.white.withOpacity(0.3)),
                border: InputBorder.none,
                enabledBorder: InputBorder.none,
                focusedBorder: InputBorder.none,
                contentPadding: EdgeInsets.zero,
              ),
              textInputAction: TextInputAction.send,
              onSubmitted: (val) {
                notifier.submitName(val);
                _nameController.clear();
              },
            ),
          ),
          const SizedBox(width: 10),
          _SendButton(
            onTap: () {
              notifier.submitName(_nameController.text);
              _nameController.clear();
            },
          ),
        ],
      ),
    );
  }

  // ── Class picker ──────────────────────────────────────────────────────────

  Widget _buildClassPicker(OnboardingNotifier notifier) {
    return _InputPanel(
      key: const ValueKey('class'),
      child: Wrap(
        spacing: 10,
        runSpacing: 10,
        children: AppConstants.classes.map((c) {
          return _OptionChip(
            label: c,
            onTap: () => notifier.selectClass(c),
          );
        }).toList(),
      ),
    );
  }

  // ── Goals picker ──────────────────────────────────────────────────────────

  Widget _buildGoalsPicker(OnboardingState state, OnboardingNotifier notifier) {
    return _InputPanel(
      key: const ValueKey('goals'),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: AppConstants.studyGoals.map((goal) {
              final selected = state.selectedGoals.contains(goal);
              return _OptionChip(
                label: goal,
                selected: selected,
                onTap: () => notifier.toggleGoal(goal),
              );
            }).toList(),
          ),
          if (state.selectedGoals.isNotEmpty) ...[
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: _GradientButton(
                label: "Let's go! 🚀",
                onTap: notifier.confirmGoals,
              ),
            ),
          ],
        ],
      ),
    );
  }
}

// ── Reusable sub-widgets ───────────────────────────────────────────────────

/// Glassmorphic panel that wraps the input controls at the bottom.
class _InputPanel extends StatelessWidget {
  final Widget child;

  const _InputPanel({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.fromLTRB(
        12,
        8,
        12,
        MediaQuery.of(context).viewInsets.bottom + 12,
      ),
      child: GlassmorphicFlexContainer(
        borderRadius: 20,
        blur: 24,
        alignment: Alignment.centerLeft,
        border: 1.2,
        linearGradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Colors.white.withOpacity(0.09),
            Colors.white.withOpacity(0.04),
          ],
        ),
        borderGradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Colors.white.withOpacity(0.4),
            Colors.white.withOpacity(0.08),
          ],
        ),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: child,
        ),
      ),
    );
  }
}

class _SendButton extends StatelessWidget {
  final VoidCallback onTap;
  const _SendButton({required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          gradient: const LinearGradient(
            colors: [AppColors.purple, AppColors.electricBlue],
          ),
          boxShadow: [
            BoxShadow(
              color: AppColors.purple.withOpacity(0.5),
              blurRadius: 12,
              offset: const Offset(0, 3),
            ),
          ],
        ),
        child: const Icon(Icons.arrow_upward_rounded, color: Colors.white, size: 20),
      ),
    );
  }
}

class _OptionChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _OptionChip({
    required this.label,
    required this.onTap,
    this.selected = false,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: 200.ms,
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(12),
          gradient: selected
              ? const LinearGradient(
                  colors: [AppColors.purple, AppColors.purpleDark],
                )
              : null,
          color: selected ? null : Colors.white.withOpacity(0.08),
          border: Border.all(
            color: selected
                ? AppColors.purple.withOpacity(0.6)
                : Colors.white.withOpacity(0.18),
            width: 1,
          ),
          boxShadow: selected
              ? [
                  BoxShadow(
                    color: AppColors.purple.withOpacity(0.35),
                    blurRadius: 10,
                    offset: const Offset(0, 3),
                  ),
                ]
              : null,
        ),
        child: Text(
          label,
          style: TextStyle(
            color: selected ? Colors.white : Colors.white.withOpacity(0.75),
            fontSize: 13,
            fontWeight: selected ? FontWeight.w600 : FontWeight.w400,
          ),
        ),
      ),
    );
  }
}

class _GradientButton extends StatelessWidget {
  final String label;
  final VoidCallback onTap;

  const _GradientButton({required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 14),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(14),
          gradient: const LinearGradient(
            colors: [AppColors.purple, AppColors.electricBlueDark],
          ),
          boxShadow: [
            BoxShadow(
              color: AppColors.purple.withOpacity(0.45),
              blurRadius: 18,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Center(
          child: Text(
            label,
            style: const TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.w700,
              fontSize: 15,
              letterSpacing: 0.3,
            ),
          ),
        ),
      ),
    );
  }
}

/// Shown briefly when onboarding finishes before routing to dashboard.
class _CompleteWidget extends StatelessWidget {
  const _CompleteWidget();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: const Text(
        '✨ Setting up your dashboard...',
        textAlign: TextAlign.center,
        style: TextStyle(
          color: Colors.white54,
          fontSize: 14,
        ),
      ),
    )
        .animate()
        .fadeIn(duration: 400.ms)
        .slideY(begin: 0.1, end: 0, duration: 400.ms);
  }
}
