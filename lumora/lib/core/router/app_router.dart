import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/onboarding/presentation/screens/onboarding_screen.dart';
import '../../shared/screens/main_shell.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    // Dashboard is the initial screen so the UI is visible on first run.
    // Change to AppRoutes.onboarding once onboarding persistence is wired up.
    initialLocation: AppRoutes.dashboard,
    debugLogDiagnostics: false,
    routes: [
      GoRoute(
        path: AppRoutes.onboarding,
        name: 'onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: AppRoutes.dashboard,
        name: 'dashboard',
        // MainShell owns the IndexedStack + floating nav bar.
        // Individual tab screens (Study, Lyra, Connect, Profile) live inside it.
        builder: (context, state) => const MainShell(),
      ),
    ],
  );
});

class AppRoutes {
  AppRoutes._();
  static const String onboarding = '/onboarding';
  static const String dashboard = '/dashboard';
}
