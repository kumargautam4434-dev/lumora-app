import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../study/presentation/screens/study_screen.dart';

class ConnectScreen extends StatelessWidget {
  const ConnectScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const _PlaceholderScreen(
      emoji: '🌐',
      title: 'Connect',
      subtitle: 'Study groups · Leaderboards\nFriends & challenges',
      accentColor: AppColors.electricBlue,
    );
  }
}
