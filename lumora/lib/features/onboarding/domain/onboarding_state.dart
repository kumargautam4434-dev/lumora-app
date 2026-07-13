/// Represents each step of Lyra's conversational onboarding.
enum OnboardingStep {
  greeting,    // Lyra introduces herself
  name,        // Asking for user's name
  classLevel,  // Asking for class (6–12)
  goals,       // Asking for study goals
  complete,    // All done — navigate to dashboard
}

/// A single chat message in the Lyra onboarding conversation.
class ChatMessage {
  final String text;
  final bool isLyra;
  final DateTime timestamp;

  const ChatMessage({
    required this.text,
    required this.isLyra,
    required this.timestamp,
  });
}

/// Immutable state for the onboarding flow.
class OnboardingState {
  final OnboardingStep step;
  final String userName;
  final String classLevel;
  final List<String> selectedGoals;
  final List<ChatMessage> messages;
  final bool isLyraTyping;

  const OnboardingState({
    this.step = OnboardingStep.greeting,
    this.userName = '',
    this.classLevel = '',
    this.selectedGoals = const [],
    this.messages = const [],
    this.isLyraTyping = false,
  });

  OnboardingState copyWith({
    OnboardingStep? step,
    String? userName,
    String? classLevel,
    List<String>? selectedGoals,
    List<ChatMessage>? messages,
    bool? isLyraTyping,
  }) {
    return OnboardingState(
      step: step ?? this.step,
      userName: userName ?? this.userName,
      classLevel: classLevel ?? this.classLevel,
      selectedGoals: selectedGoals ?? this.selectedGoals,
      messages: messages ?? this.messages,
      isLyraTyping: isLyraTyping ?? this.isLyraTyping,
    );
  }
}
