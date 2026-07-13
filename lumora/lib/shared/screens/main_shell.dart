import 'package:flutter/material.dart';
import '../../features/connect/presentation/screens/connect_screen.dart';
import '../../features/dashboard/presentation/screens/dashboard_screen.dart';
import '../../features/lyra/presentation/screens/lyra_screen.dart';
import '../../features/profile/presentation/screens/profile_screen.dart';
import '../../features/study/presentation/screens/study_screen.dart';
import '../widgets/floating_nav_bar.dart';

/// Root shell that owns the bottom navigation state and keeps all
/// tab screens alive via IndexedStack.
class MainShell extends StatefulWidget {
  const MainShell({super.key});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _currentIndex = 0;

  // All five tab screens — kept alive by IndexedStack
  static const _screens = [
    DashboardScreen(),
    StudyScreen(),
    LyraScreen(),
    ConnectScreen(),
    ProfileScreen(),
  ];

  void _onNavTap(int index) {
    if (index == _currentIndex) return;
    setState(() => _currentIndex = index);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: Stack(
        children: [
          // ── Tab content ──────────────────────────────────────────────────
          IndexedStack(
            index: _currentIndex,
            children: _screens,
          ),

          // ── Floating nav bar pinned at bottom ────────────────────────────
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: FloatingNavBar(
              currentIndex: _currentIndex,
              onTap: _onNavTap,
            ),
          ),
        ],
      ),
    );
  }
}
