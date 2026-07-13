/// Represents a single task in the daily mission list.
class MissionTask {
  final String title;
  final String subject;
  final bool completed;
  final int xpReward;

  const MissionTask({
    required this.title,
    required this.subject,
    this.completed = false,
    this.xpReward = 50,
  });

  MissionTask copyWith({bool? completed}) => MissionTask(
        title: title,
        subject: subject,
        completed: completed ?? this.completed,
        xpReward: xpReward,
      );
}

/// Subject study progress entry.
class SubjectProgress {
  final String name;
  final String emoji;
  final int chaptersCompleted;
  final int chaptersTotal;
  final int color; // ARGB int for Color()

  const SubjectProgress({
    required this.name,
    required this.emoji,
    required this.chaptersCompleted,
    required this.chaptersTotal,
    required this.color,
  });

  double get progress =>
      chaptersTotal == 0 ? 0 : chaptersCompleted / chaptersTotal;
}

/// Top-level dashboard state.
class DashboardState {
  final String userName;
  final int streak;
  final int coins;
  final int xp;
  final int xpRequired;
  final int level;
  final List<MissionTask> todaysMissions;
  final List<SubjectProgress> subjects;
  final bool isLyraListening;

  const DashboardState({
    this.userName = 'Gautam',
    this.streak = 7,
    this.coins = 1240,
    this.xp = 340,
    this.xpRequired = 500,
    this.level = 3,
    this.todaysMissions = const [],
    this.subjects = const [],
    this.isLyraListening = false,
  });

  int get missionsCompleted =>
      todaysMissions.where((t) => t.completed).length;

  double get missionProgress =>
      todaysMissions.isEmpty ? 0 : missionsCompleted / todaysMissions.length;

  DashboardState copyWith({
    String? userName,
    int? streak,
    int? coins,
    int? xp,
    int? level,
    List<MissionTask>? todaysMissions,
    List<SubjectProgress>? subjects,
    bool? isLyraListening,
  }) {
    return DashboardState(
      userName: userName ?? this.userName,
      streak: streak ?? this.streak,
      coins: coins ?? this.coins,
      xp: xp ?? this.xp,
      xpRequired: xpRequired,
      level: level ?? this.level,
      todaysMissions: todaysMissions ?? this.todaysMissions,
      subjects: subjects ?? this.subjects,
      isLyraListening: isLyraListening ?? this.isLyraListening,
    );
  }
}
