import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../domain/onboarding_state.dart';
import '../../../core/constants/app_constants.dart';

class OnboardingNotifier extends StateNotifier<OnboardingState> {
  OnboardingNotifier() : super(const OnboardingState()) {
    _startConversation();
  }

  /// Lyra sends a message after a short simulated typing delay.
  void _lyraMessage(String text, {Duration delay = const Duration(milliseconds: 600)}) {
    state = state.copyWith(isLyraTyping: true);
    Future.delayed(delay, () {
      if (!mounted) return;
      state = state.copyWith(
        isLyraTyping: false,
        messages: [
          ...state.messages,
          ChatMessage(text: text, isLyra: true, timestamp: DateTime.now()),
        ],
      );
    });
  }

  void _userMessage(String text) {
    state = state.copyWith(
      messages: [
        ...state.messages,
        ChatMessage(text: text, isLyra: false, timestamp: DateTime.now()),
      ],
    );
  }

  void _startConversation() {
    // First message — short delay so screen renders first
    _lyraMessage(AppConstants.lyraGreeting1, delay: const Duration(milliseconds: 800));

    // Second message — staggered
    Future.delayed(const Duration(milliseconds: 2400), () {
      if (!mounted) return;
      _lyraMessage(AppConstants.lyraGreeting2, delay: const Duration(milliseconds: 700));
      Future.delayed(const Duration(milliseconds: 1000), () {
        if (!mounted) return;
        state = state.copyWith(step: OnboardingStep.name);
      });
    });
  }

  /// User submits their name.
  void submitName(String name) {
    final trimmed = name.trim();
    if (trimmed.isEmpty) return;

    _userMessage(trimmed);
    state = state.copyWith(userName: trimmed);

    Future.delayed(const Duration(milliseconds: 300), () {
      if (!mounted) return;
      _lyraMessage(
        "Love that name, $trimmed! 🔥 What class are you in right now?",
        delay: const Duration(milliseconds: 700),
      );
      Future.delayed(const Duration(milliseconds: 900), () {
        if (!mounted) return;
        state = state.copyWith(step: OnboardingStep.classLevel);
      });
    });
  }

  /// User selects their class.
  void selectClass(String classLevel) {
    _userMessage(classLevel);
    state = state.copyWith(classLevel: classLevel);

    Future.delayed(const Duration(milliseconds: 300), () {
      if (!mounted) return;
      _lyraMessage(
        "${state.userName}, $classLevel — exciting times ahead! 🚀\n\nWhat are your big study goals? Pick as many as you like!",
        delay: const Duration(milliseconds: 700),
      );
      Future.delayed(const Duration(milliseconds: 1000), () {
        if (!mounted) return;
        state = state.copyWith(step: OnboardingStep.goals);
      });
    });
  }

  /// Toggle a goal on/off.
  void toggleGoal(String goal) {
    final current = List<String>.from(state.selectedGoals);
    if (current.contains(goal)) {
      current.remove(goal);
    } else {
      current.add(goal);
    }
    state = state.copyWith(selectedGoals: current);
  }

  /// User confirms selected goals.
  void confirmGoals() {
    if (state.selectedGoals.isEmpty) return;

    final joined = state.selectedGoals.join(' · ');
    _userMessage(joined);

    Future.delayed(const Duration(milliseconds: 400), () {
      if (!mounted) return;
      _lyraMessage(
        "I love your ambition, ${state.userName}! 🌟\n\nI'll make every session count — smarter study plans, instant answers, and zero fluff. Let's build something incredible together.",
        delay: const Duration(milliseconds: 800),
      );

      Future.delayed(const Duration(milliseconds: 2600), () {
        if (!mounted) return;
        state = state.copyWith(step: OnboardingStep.complete);
      });
    });
  }
}

final onboardingProvider =
    StateNotifierProvider<OnboardingNotifier, OnboardingState>(
  (ref) => OnboardingNotifier(),
);
