import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/constants/app_constants.dart';

/// Placeholder dashboard — to be built in the next phase.
class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.black,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            ShaderMask(
              shaderCallback: (b) => const LinearGradient(
                colors: [AppColors.purple, AppColors.electricBlue],
              ).createShader(b),
              child: const Text(
                AppConstants.appName,
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 40,
                  fontWeight: FontWeight.w900,
                  letterSpacing: 4,
                ),
              ),
            )
                .animate()
                .fadeIn(duration: 700.ms)
                .scale(begin: const Offset(0.85, 0.85), duration: 700.ms, curve: Curves.easeOut),

            const SizedBox(height: 12),

            Text(
              AppConstants.tagline,
              style: TextStyle(
                color: Colors.white.withOpacity(0.45),
                fontSize: 14,
                letterSpacing: 0.5,
              ),
            )
                .animate(delay: 300.ms)
                .fadeIn(duration: 500.ms),

            const SizedBox(height: 40),

            Text(
              'Dashboard coming next 🚀',
              style: TextStyle(
                color: AppColors.purple.withOpacity(0.7),
                fontSize: 13,
              ),
            )
                .animate(delay: 600.ms)
                .fadeIn(duration: 500.ms),
          ],
        ),
      ),
    );
  }
}
