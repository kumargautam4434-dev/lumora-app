import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../domain/dashboard_state.dart';

class DashboardNotifier extends StateNotifier<DashboardState> {
  DashboardNotifier() : super(_initialState());

  static DashboardState _initialState() {
    return const DashboardState(
      userName: 'Gautam',
      streak: 7,
      coins: 1240,
      xp: 340,
      xpRequired: 500,
      level: 3,
      todaysMissions: [
        MissionTask(
          title: 'Revise Chapter 4 — Motion',
          subject: 'Physics',
          completed: true,
          xpReward: 100,
        ),
        MissionTask(
          title: 'Solve 10 Algebra problems',
          subject: 'Maths',
          completed: true,
          xpReward: 80,
        ),
        MissionTask(
          title: 'Read Heredity & Evolution',
          subject: 'Biology',
          completed: false,
          xpReward: 90,
        ),
        MissionTask(
          title: 'Practice Past Paper — 2023',
          subject: 'Chemistry',
          completed: false,
          xpReward: 120,
        ),
      ],
      subjects: [
        SubjectProgress(
          name: 'Physics',
          emoji: '⚡',
          chaptersCompleted: 6,
          chaptersTotal: 12,
          color: 0xFF7B2FBE,
        ),
        SubjectProgress(
          name: 'Maths',
          emoji: '📐',
          chaptersCompleted: 9,
          chaptersTotal: 14,
          color: 0xFF00D4FF,
        ),
        SubjectProgress(
          name: 'Chemistry',
          emoji: '🧪',
          chaptersCompleted: 4,
          chaptersTotal: 12,
          color: 0xFF00E676,
        ),
        SubjectProgress(
          name: 'Biology',
          emoji: '🌿',
          chaptersCompleted: 3,
          chaptersTotal: 10,
          color: 0xFFFFB74D,
        ),
      ],
    );
  }

  void toggleMission(int index) {
    final updated = List<MissionTask>.from(state.todaysMissions);
    updated[index] = updated[index].copyWith(
      completed: !updated[index].completed,
    );
    // Award / deduct XP on toggle
    final xpDelta = updated[index].completed
        ? updated[index].xpReward
        : -updated[index].xpReward;
    state = state.copyWith(
      todaysMissions: updated,
      xp: (state.xp + xpDelta).clamp(0, state.xpRequired),
    );
  }

  void toggleLyraListening() {
    state = state.copyWith(isLyraListening: !state.isLyraListening);
  }
}

final dashboardProvider =
    StateNotifierProvider<DashboardNotifier, DashboardState>(
  (ref) => DashboardNotifier(),
);
