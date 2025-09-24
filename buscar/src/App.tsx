// App.tsx
import { useState, useEffect } from 'react';
import './App.css'; // Este arquivo pode ser opcional se estiver usando Tailwind direto no projeto

// Tipagem do usuário
type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  company: {
    name: string;
  };
};

// Ícone de busca (SVG)
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6 text-gray-400"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

function App() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Buscar dados com debounce
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setUsers([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    const debounceFetch = setTimeout(async () => {
      try {
        const response = await fetch(`https://dummyjson.com/users/search?q=${searchTerm}`);
        if (!response.ok) {
          throw new Error('Erro ao buscar dados');
        }
        const data = await response.json();
        setUsers(data.users);
      } catch (err) {
        console.error('Erro ao buscar dados:', err);
        setError('Não foi possível buscar os dados. Tente novamente mais tarde.');
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(debounceFetch);
  }, [searchTerm]);

  return (
    <div className="bg-gray-900 min-h-screen w-full flex items-center justify-center font-sans p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
          Busca de Usuários
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Digite um nome para buscar usuários em tempo real.
        </p>

        {/* Campo de busca */}
        <div className="relative flex items-center w-full bg-gray-800 rounded-full shadow-lg transition-all duration-300 focus-within:ring-2 focus-within:ring-purple-500">
          <div className="pl-6 pr-3">
            <SearchIcon />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome..."
            className="w-full h-16 bg-transparent text-white text-lg placeholder-gray-500 border-none outline-none"
          />
        </div>

        {/* Resultados */}
        <div className="mt-8 w-full">
          {loading && <p className="text-center text-gray-400 text-lg">Buscando...</p>}
          {error && <p className="text-center text-red-500 text-lg">{error}</p>}
          {!loading && !error && users.length === 0 && searchTerm.trim() !== '' && (
            <p className="text-center text-gray-400 text-lg">Nenhum usuário encontrado.</p>
          )}
          {!loading && !error && users.length > 0 && (
            <ul className="space-y-4">
              {users.map((user: User) => (
                <li
                  key={user.id}
                  className="bg-gray-800/50 p-4 rounded-lg flex items-center space-x-4 shadow-md hover:bg-gray-700/50 transition-colors duration-300"
                >
                  <img
                    src={user.image}
                    alt={`Foto de ${user.firstName} ${user.lastName}`}
                    className="w-16 h-16 rounded-full border-2 border-purple-500 object-cover"
                    onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://placehold.co/64x64/1F2937/FFFFFF?text=?';
                    }}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{`${user.firstName} ${user.lastName}`}</h3>
                    <p className="text-gray-400">{user.email}</p>
                    <p className="text-sm text-gray-500">{user.company.name}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
