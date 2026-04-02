import { AuthProvider } from "./app/providers/AuthProvider";
import { QueryProvider } from "./app/providers/QueryProvider";
import { SocketProvider } from "./app/providers/SocketProvider";
import AppRouter from "./app/router/AppRouter";

function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <SocketProvider>
          <AppRouter />
        </SocketProvider>
      </AuthProvider>
    </QueryProvider>
  );
}

export default App;
