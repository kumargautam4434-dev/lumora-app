class AppConstants {
  AppConstants._();

  // App info
  static const String appName = 'LUMORA';
  static const String lyraName = 'Lyra';
  static const String tagline = 'Your Personal AI Study OS';

  // Storage keys
  static const String keyOnboardingComplete = 'onboarding_complete';
  static const String keyUserName = 'user_name';
  static const String keyUserClass = 'user_class';
  static const String keyUserGoals = 'user_goals';
  static const String keyUserXP = 'user_xp';
  static const String keyUserLevel = 'user_level';

  // Class options (Class 6–12)
  static const List<String> classes = [
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
  ];

  // Study goal options
  static const List<String> studyGoals = [
    '🏆 Score 90%+ in exams',
    '🚀 Crack JEE / NEET',
    '🌟 Build strong concepts',
    '⏰ Stay consistent daily',
    '🧘 Reduce exam stress',
    '📖 Learn faster & smarter',
    '💡 Understand, not memorise',
    '🎯 Ace board exams',
  ];

  // Lyra onboarding messages
  static const String lyraGreeting1 =
      "Hey! 👋 I'm Lyra, your personal AI study companion inside LUMORA.";
  static const String lyraGreeting2 =
      "I'm here to help you learn smarter, stay consistent, and actually enjoy studying. But first — what should I call you? ✨";

  // Gamification
  static const int xpPerSession = 50;
  static const int xpPerChapter = 100;
  static const int xpPerFlashcard = 10;
  static const int xpPerPomodoro = 25;
  static const int xpPerLevel = 500;
}
