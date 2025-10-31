import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg
              className="w-10 h-10 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span className="text-3xl font-bold text-gray-900">LeadFlow AI</span>
          </div>
          <p className="text-gray-600">
            Connectez-vous pour accéder à votre dashboard
          </p>
        </div>

        {/* Clerk Sign In Component */}
        <SignIn
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'shadow-xl',
            },
          }}
          routing="path"
          path="/sign-in"
          redirectUrl="/dashboard"
          signUpUrl="/sign-up"
        />

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-8">
          Pas encore de compte ?{' '}
          <a href="/sign-up" className="text-blue-600 hover:text-blue-700 font-medium">
            Créez-en un gratuitement
          </a>
        </p>
      </div>
    </div>
  );
}

