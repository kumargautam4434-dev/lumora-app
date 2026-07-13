import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../study/presentation/screens/study_screen.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const _PlaceholderScreen(
      emoji: '👤',
      title: 'Profile',
      subtitle: 'XP history · Achievements\nSettings & preferences',
      accentColor: AppColors.purpleLight,
    );
  }
}
