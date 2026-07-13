import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../core/theme/app_colors.dart';

class FloatingNavBar extends StatelessWidget {
  final int currentIndex;
  final ValueChanged<int> onTap;

  const FloatingNavBar({
    super.key,
    required this.currentIndex,
    required this.onTap,
  });

  static const _items = [
    _NavItem(icon: Icons.home_rounded, label: 'Home'),
    _NavItem(icon: Icons.menu_book_rounded, label: 'Study'),
    _NavItem(icon: null, label: 'Lyra'), // centre orb — special case
    _NavItem(icon: Icons.hub_rounded, label: 'Connect'),
    _NavItem(icon: Icons.person_rounded, label: 'Profile'),
  ];

  @override
  Widget build(BuildContext context) {
    final bottomInset = MediaQuery.of(context).padding.bottom;

    return Padding(
      padding: EdgeInsets.fromLTRB(20, 0, 20, bottomInset + 14),
      child: SizedBox(
        height: 76, // pill height + room for raised orb
        child: Stack(
          clipBehavior: Clip.none,
          alignment: Alignment.bottomCenter,
          children: [
            // ── Glass pill ──────────────────────────────────────────────────
            Positioned(
              bottom: 0,
              left: 0,
              right: 0,
              child: ClipRRect(
                borderRadius: BorderRadius.circular(36),
                child: BackdropFilter(
                  filter: ImageFilter.blur(sigmaX: 24, sigmaY: 24),
                  child: Container(
                    height: 62,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(36),
                      gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [
                          Colors.white.withOpacity(0.09),
                          Colors.white.withOpacity(0.04),
                        ],
                      ),
                      border: Border.all(
                        color: Colors.white.withOpacity(0.16),
                        width: 1,
                      ),
                    ),
                    child: Row(
                      children: List.generate(_items.length, (i) {
                        if (i == 2) {
                          // Centre placeholder — the raised orb sits above
                          return const Expanded(child: SizedBox());
                        }
                        return Expanded(
                          child: _NavTile(
                            icon: _items[i].icon!,
                            label: _items[i].label,
                            selected: currentIndex == i,
                            onTap: () => onTap(i),
                          ),
                        );
                      }),
                    ),
                  ),
                ),
              ),
            ),

            // ── Centre Lyra orb (raised above pill) ─────────────────────────
            Positioned(
              bottom: 18, // floats 18px above pill baseline
              child: _LyraCentreButton(
                selected: currentIndex == 2,
                onTap: () => onTap(2),
              ),
            ),
          ],
        ),
      ),
    )
        .animate()
        .fadeIn(duration: 500.ms, delay: 200.ms)
        .slideY(begin: 0.3, end: 0, duration: 500.ms, delay: 200.ms, curve: Curves.easeOut);
  }
}

// ── Nav tile (non-centre) ────────────────────────────────────────────────────

class _NavTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _NavTile({
    required this.icon,
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          AnimatedContainer(
            duration: 220.ms,
            padding: const EdgeInsets.all(6),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              color: selected
                  ? AppColors.purple.withOpacity(0.22)
                  : Colors.transparent,
            ),
            child: Icon(
              icon,
              size: 22,
              color: selected
                  ? AppColors.purpleLight
                  : Colors.white.withOpacity(0.38),
            ),
          ),
          const SizedBox(height: 2),
          AnimatedDefaultTextStyle(
            duration: 220.ms,
            style: TextStyle(
              color: selected
                  ? AppColors.purpleLight
                  : Colors.white.withOpacity(0.35),
              fontSize: 10,
              fontWeight: selected ? FontWeight.w700 : FontWeight.w400,
            ),
            child: Text(label),
          ),
        ],
      ),
    );
  }
}

// ── Centre Lyra button ────────────────────────────────────────────────────────

class _LyraCentreButton extends StatelessWidget {
  final bool selected;
  final VoidCallback onTap;

  const _LyraCentreButton({
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Glow halo
          Container(
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: AppColors.purple.withOpacity(selected ? 0.7 : 0.4),
                  blurRadius: selected ? 28 : 16,
                  spreadRadius: selected ? 4 : 2,
                ),
                BoxShadow(
                  color: AppColors.electricBlue.withOpacity(selected ? 0.4 : 0.2),
                  blurRadius: 12,
                ),
              ],
            ),
            child: AnimatedContainer(
              duration: 280.ms,
              width: selected ? 56 : 52,
              height: selected ? 56 : 52,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: selected
                      ? [AppColors.purpleLight, AppColors.electricBlueDark]
                      : [AppColors.purple, AppColors.purpleDark],
                ),
                border: Border.all(
                  color: Colors.white.withOpacity(0.25),
                  width: 1.5,
                ),
              ),
              child: Center(
                child: Text(
                  '✦',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: selected ? 22 : 20,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ),
          )
              .animate(onPlay: (c) => c.repeat(reverse: true))
              .scaleXY(
                begin: 0.96,
                end: 1.04,
                duration: 2.4.seconds,
                curve: Curves.easeInOut,
              ),
          const SizedBox(height: 3),
          Text(
            'Lyra',
            style: TextStyle(
              color: selected ? AppColors.purpleLight : Colors.white.withOpacity(0.45),
              fontSize: 10,
              fontWeight: selected ? FontWeight.w700 : FontWeight.w400,
            ),
          ),
        ],
      ),
    );
  }
}

// ── Data class ────────────────────────────────────────────────────────────────

class _NavItem {
  final IconData? icon;
  final String label;
  const _NavItem({required this.icon, required this.label});
}
