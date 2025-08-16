// Complete AI Painting Generator Application
console.log('App.js loaded successfully');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded');
  
  const root = document.getElementById('root');
  if (root) {
    console.log('Root element found');
    
    // Main App Component
    const App = () => {
      const [currentRoute, setCurrentRoute] = React.useState(window.location.hash || '#/');
      const [user, setUser] = React.useState(JSON.parse(localStorage.getItem('user') || 'null'));
      
      React.useEffect(() => {
        const handleHashChange = () => {
          const newRoute = window.location.hash;
          console.log('Hash changed to:', newRoute);
          setCurrentRoute(newRoute);
        };
        
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
      }, []);
      
      // Check authentication
      if (!user && currentRoute !== '#/login' && currentRoute !== '#/register') {
        window.location.hash = '#/login';
        return React.createElement(Login, { onLogin: setUser });
      }
      
      // Routing logic
      if (currentRoute === '#/login') {
        return React.createElement(Login, { onLogin: setUser });
      }
      
      if (currentRoute === '#/register') {
        return React.createElement(Register, { onRegister: setUser });
      }
      
      if (currentRoute.startsWith('#/title/')) {
        const titleId = currentRoute.split('/')[2];
        return React.createElement(TitleDetail, { titleId, user, onBack: () => window.location.hash = '#/' });
      }
      
      // Main dashboard
      return React.createElement(Dashboard, { user, onLogout: () => { setUser(null); localStorage.removeItem('user'); } });
    };
    
    // Login Component
    const Login = ({ onLogin }) => {
      const [email, setEmail] = React.useState('');
      const [password, setPassword] = React.useState('');
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState('');
      
      const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
          // Mock login - replace with real API call later
          if (email && password) {
            const userData = { username: email, id: Date.now() };
            localStorage.setItem('user', JSON.stringify(userData));
            onLogin(userData);
            window.location.hash = '#/';
          } else {
            setError('Please enter email and password');
          }
        } catch (err) {
          setError('Login failed');
        } finally {
          setLoading(false);
        }
      };
      
      return React.createElement('div', { 
        style: { 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          background: '#f9fafb',
          padding: '20px'
        } 
      },
        React.createElement('div', { style: { maxWidth: '400px', width: '100%' } },
          React.createElement('h2', { 
            style: { 
              textAlign: 'center', 
              fontSize: '2rem', 
              fontWeight: 'bold', 
              color: '#111827',
              marginBottom: '1rem'
            } 
          }, 'Sign in to your account'),
          React.createElement('p', { 
            style: { 
              textAlign: 'center', 
              color: '#6b7280',
              marginBottom: '2rem'
            } 
          }, 'Or ', 
            React.createElement('a', {
              href: '#/register',
              style: { color: '#3b82f6', textDecoration: 'none' }
            }, 'create a new account')
          ),
          React.createElement('form', { onSubmit: handleSubmit, style: { marginTop: '2rem' } },
            error && React.createElement('div', { 
              style: { 
                background: '#fef2f2', 
                border: '1px solid #fecaca', 
                color: '#dc2626', 
                padding: '12px', 
                borderRadius: '6px',
                marginBottom: '1rem'
              } 
            }, error),
            React.createElement('div', { style: { marginBottom: '1rem' } },
              React.createElement('input', {
                type: 'email',
                required: true,
                value: email,
                onChange: (e) => setEmail(e.target.value),
                style: {
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px'
                },
                placeholder: 'Email address'
              })
            ),
            React.createElement('div', { style: { marginBottom: '1.5rem' } },
              React.createElement('input', {
                type: 'password',
                required: true,
                value: password,
                onChange: (e) => setPassword(e.target.value),
                style: {
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px'
                },
                placeholder: 'Password'
              })
            ),
            React.createElement('button', {
              type: 'submit',
              disabled: loading,
              style: {
                width: '100%',
                padding: '12px',
                background: loading ? '#9ca3af' : '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer'
              }
            }, loading ? 'Signing in...' : 'Sign in')
          )
        )
      );
    };
    
    // Register Component
    const Register = ({ onRegister }) => {
      const [username, setUsername] = React.useState('');
      const [email, setEmail] = React.useState('');
      const [password, setPassword] = React.useState('');
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState('');
      
      const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
          if (username && email && password) {
            const userData = { username, id: Date.now() };
            localStorage.setItem('user', JSON.stringify(userData));
            onRegister(userData);
            window.location.hash = '#/';
          } else {
            setError('Please fill in all fields');
          }
        } catch (err) {
          setError('Registration failed');
        } finally {
          setLoading(false);
        }
      };
      
      return React.createElement('div', { 
        style: { 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          background: '#f9fafb',
          padding: '20px'
        } 
      },
        React.createElement('div', { style: { maxWidth: '400px', width: '100%' } },
          React.createElement('h2', { 
            style: { 
              textAlign: 'center', 
              fontSize: '2rem', 
              fontWeight: 'bold', 
              color: '#111827',
              marginBottom: '1rem'
            } 
          }, 'Create your account'),
          React.createElement('p', { 
            style: { 
              textAlign: 'center', 
              color: '#6b7280',
              marginBottom: '2rem'
            } 
          }, 'Or ', 
            React.createElement('a', {
              href: '#/login',
              style: { color: '#3b82f6', textDecoration: 'none' }
            }, 'sign in to your existing account')
          ),
          React.createElement('form', { onSubmit: handleSubmit, style: { marginTop: '2rem' } },
            error && React.createElement('div', { 
              style: { 
                background: '#fef2f2', 
                border: '1px solid #fecaca', 
                color: '#dc2626', 
                padding: '12px', 
                borderRadius: '6px',
                marginBottom: '1rem'
              } 
            }, error),
            React.createElement('div', { style: { marginBottom: '1rem' } },
              React.createElement('input', {
                type: 'text',
                required: true,
                value: username,
                onChange: (e) => setUsername(e.target.value),
                style: {
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px'
                },
                placeholder: 'Username'
              })
            ),
            React.createElement('div', { style: { marginBottom: '1rem' } },
              React.createElement('input', {
                type: 'email',
                required: true,
                value: email,
                onChange: (e) => setEmail(e.target.value),
                style: {
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px'
                },
                placeholder: 'Email address'
              })
            ),
            React.createElement('div', { style: { marginBottom: '1.5rem' } },
              React.createElement('input', {
                type: 'password',
                required: true,
                value: password,
                onChange: (e) => setPassword(e.target.value),
                style: {
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px'
                },
                placeholder: 'Password'
              })
            ),
            React.createElement('button', {
              type: 'submit',
              disabled: loading,
              style: {
                width: '100%',
                padding: '12px',
                background: loading ? '#9ca3af' : '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer'
              }
            }, loading ? 'Creating account...' : 'Create account')
          )
        )
      );
    };
    
    // Dashboard Component
    const Dashboard = ({ user, onLogout }) => {
      const [titles, setTitles] = React.useState([]);
      const [showCreateForm, setShowCreateForm] = React.useState(false);
      const [newTitle, setNewTitle] = React.useState('');
      const [newInstructions, setNewInstructions] = React.useState('');
      const [numberOfPaintings, setNumberOfPaintings] = React.useState('');
      const [loading, setLoading] = React.useState(false);
      
      // Load titles from localStorage
      React.useEffect(() => {
        const savedTitles = JSON.parse(localStorage.getItem(`titles_${user.id}`) || '[]');
        setTitles(savedTitles);
      }, [user.id]);
      
      // Save titles to localStorage
      const saveTitles = (newTitles) => {
        localStorage.setItem(`titles_${user.id}`, JSON.stringify(newTitles));
        setTitles(newTitles);
      };
      
      const handleCreateTitle = (e) => {
        e.preventDefault();
        if (newTitle.trim()) {
          const newTitleObj = {
            id: Date.now(),
            title: newTitle,
            instructions: newInstructions,
            numberOfPaintings: numberOfPaintings,
            created_at: new Date().toISOString(),
            user_id: user.id
          };
          
          const updatedTitles = [...titles, newTitleObj];
          saveTitles(updatedTitles);
          
          setNewTitle('');
          setNewInstructions('');
          setNumberOfPaintings('');
          setShowCreateForm(false);
        }
      };
      
      const handleDeleteTitle = (titleId) => {
        if (confirm('Are you sure you want to delete this title?')) {
          const updatedTitles = titles.filter(t => t.id !== titleId);
          saveTitles(updatedTitles);
        }
      };
      
      return React.createElement('div', { style: { minHeight: '100vh', background: '#f9fafb' } },
        // Header
        React.createElement('div', { style: { background: 'white', borderBottom: '1px solid #e5e7eb', padding: '1rem' } },
          React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            React.createElement('h1', { style: { fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' } }, '🎨 AI Painting Generator'),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '1rem' } },
              React.createElement('span', { style: { color: '#6b7280' } }, `Welcome, ${user.username}`),
              React.createElement('button', {
                onClick: onLogout,
                style: {
                  padding: '8px 16px',
                  background: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }
              }, 'Logout')
            )
          )
        ),
        // Main Content
        React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' } },
          // Create Title Section
          React.createElement('div', { style: { marginBottom: '2rem' } },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' } },
              React.createElement('h2', { style: { fontSize: '1.25rem', fontWeight: '600', color: '#111827' } }, 'Your Titles'),
              React.createElement('button', {
                onClick: () => setShowCreateForm(!showCreateForm),
                style: {
                  padding: '12px 24px',
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }
              }, showCreateForm ? 'Cancel' : 'Create New Title')
            ),
            showCreateForm && React.createElement('form', { onSubmit: handleCreateTitle, style: { background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e7eb' } },
              React.createElement('div', { style: { marginBottom: '1rem' } },
                React.createElement('label', { style: { display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' } }, 'Title'),
                React.createElement('input', {
                  type: 'text',
                  value: newTitle,
                  onChange: (e) => setNewTitle(e.target.value),
                  style: {
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '16px'
                  },
                  placeholder: 'Enter a creative title...',
                  required: true
                })
              ),
              React.createElement('div', { style: { marginBottom: '1.5rem' } },
                React.createElement('label', { style: { display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' } }, 'Instructions'),
                React.createElement('textarea', {
                  value: newInstructions,
                  onChange: (e) => setNewInstructions(e.target.value),
                  rows: 3,
                  style: {
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '16px'
                  },
                  placeholder: 'Add specific instructions for the AI...'
                })
              ),
              React.createElement('div', { style: { marginBottom: '1rem' } },
                React.createElement('label', { style: { display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' } }, 'Number of Images'),
                React.createElement('input', {
                  type: 'text',
                  value: numberOfPaintings,
                  onChange: (e) => setNumberOfPaintings(e.target.value),
                  style: {
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '16px'
                  },
                  placeholder: 'Enter Number of Images...',
                  required: true
                })
              ),
              React.createElement('div', { style: { display: 'flex', justifyContent: 'end', gap: '1rem' } },
                React.createElement('button', {
                  type: 'submit',
                  style: {
                    padding: '12px 24px',
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }
                }, 'Create Images')
              )
            )
          ),
          // Titles Grid
          titles.length === 0 ? 
            React.createElement('div', { style: { textAlign: 'center', padding: '3rem', color: '#6b7280' } },
              React.createElement('p', { style: { fontSize: '1.125rem', marginBottom: '0.5rem' } }, 'No titles created yet.'),
              React.createElement('p', { style: { color: '#9ca3af' } }, 'Create your first title to start generating paintings!')
            ) :
            React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' } },
              titles.map(title => 
                React.createElement('div', { key: title.id, style: { background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden' } },
                  React.createElement('div', { style: { padding: '1.5rem' } },
                    React.createElement('h3', { style: { fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' } }, title.title),
                    title.instructions && React.createElement('p', { style: { color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' } }, title.instructions),
                    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                      React.createElement('span', { style: { fontSize: '0.875rem', color: '#9ca3af' } }, 
                        'Created ', new Date(title.created_at).toLocaleDateString()
                      ),
                      React.createElement('div', { style: { display: 'flex', gap: '0.5rem' } },
                        React.createElement('a', {
                          href: `#/title/${title.id}`,
                          style: {
                            padding: '8px 16px',
                            background: '#3b82f6',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontSize: '0.875rem',
                            fontWeight: '500'
                          }
                        }, 'View Details'),
                        React.createElement('button', {
                          onClick: () => handleDeleteTitle(title.id),
                          style: {
                            padding: '8px 16px',
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            cursor: 'pointer'
                          }
                        }, 'Delete')
                      )
                    )
                  )
                )
              )
            )
        )
      );
    };
    
    // Title Detail Component
    const TitleDetail = ({ titleId, user, onBack }) => {
      const [title, setTitle] = React.useState(null);
      const [paintings, setPaintings] = useState([]);
      const [loading, setLoading] = useState(false);
      
      // Load title data
      React.useEffect(() => {
        const savedTitles = JSON.parse(localStorage.getItem(`titles_${user.id}`) || '[]');
        const foundTitle = savedTitles.find(t => t.id == titleId);
        if (foundTitle) {
          setTitle(foundTitle);
        }
        
        // Load paintings from localStorage
        const savedPaintings = JSON.parse(localStorage.getItem(`paintings_${titleId}`) || '[]');
        setPaintings(savedPaintings);
      }, [titleId, user.id]);
      
      if (!title) {
        return React.createElement('div', { style: { padding: '2rem', textAlign: 'center' } },
          React.createElement('p', null, 'Title not found')
        );
      }
      
      return React.createElement('div', { style: { minHeight: '100vh', background: '#f9fafb' } },
        // Header
        React.createElement('div', { style: { background: 'white', borderBottom: '1px solid #e5e7eb', padding: '1rem' } },
          React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '1rem' } },
            React.createElement('button', {
              onClick: onBack,
              style: {
                padding: '8px 16px',
                background: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }
            }, '← Back'),
            React.createElement('h1', { style: { fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' } }, title.title)
          )
        ),
        // Main Content
        React.createElement('div', { style: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' } },
          React.createElement('div', { style: { background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e7eb', marginBottom: '2rem' } },
            React.createElement('h2', { style: { fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '1rem' } }, 'Title Details'),
            React.createElement('p', { style: { color: '#6b7280', marginBottom: '0.5rem' } }, title.instructions || 'No instructions provided'),
            React.createElement('p', { style: { fontSize: '0.875rem', color: '#9ca3af' } }, 
              'Created ', new Date(title.created_at).toLocaleDateString()
            )
          ),
          // Painting Generator
          React.createElement(PaintingGenerator, { titleId, title, paintings, setPaintings })
        )
      );
    };
    
    // Painting Generator Component
    const PaintingGenerator = ({ titleId, title, paintings, setPaintings }) => {
      const [isGenerating, setIsGenerating] = useState(false);
      const [error, setError] = useState(null);
      
      // Save paintings to localStorage
      const savePaintings = (newPaintings) => {
        localStorage.setItem(`paintings_${titleId}`, JSON.stringify(newPaintings));
        setPaintings(newPaintings);
      };
      
      const handleGenerate = async () => {
        if (isGenerating) return;
        
        setIsGenerating(true);
        setError(null);
        
        try {
          // Create 5 placeholder paintings
          const newPaintings = [];
          for (let i = 0; i < 5; i++) {
            const painting = {
              id: Date.now() + i,
              title_id: titleId,
              status: 'creating_prompt',
              summary: '',
              created_at: new Date().toISOString(),
              progress: 0
            };
            newPaintings.push(painting);
          }
          
          // Add to existing paintings
          const updatedPaintings = [...paintings, ...newPaintings];
          savePaintings(updatedPaintings);
          
          // Simulate generation process
          simulateGeneration(newPaintings, updatedPaintings);
          
        } catch (err) {
          console.error('Failed to generate paintings:', err);
          setError('Failed to generate paintings');
        } finally {
          setIsGenerating(false);
        }
      };
      
      const simulateGeneration = (newPaintings, allPaintings) => {
        newPaintings.forEach((painting, index) => {
          // Simulate prompt creation
          setTimeout(() => {
            const updatedPaintings = allPaintings.map(p => 
              p.id === painting.id ? { ...p, status: 'prompt_created', progress: 25 } : p
            );
            savePaintings(updatedPaintings);
          }, (index + 1) * 2000);
          
          // Simulate image generation
          setTimeout(() => {
            const updatedPaintings = allPaintings.map(p => 
              p.id === painting.id ? { ...p, status: 'creating_image', progress: 50 } : p
            );
            savePaintings(updatedPaintings);
          }, (index + 1) * 4000);
          
          // Simulate completion
          setTimeout(() => {
            const updatedPaintings = allPaintings.map(p => 
              p.id === painting.id ? { 
                ...p, 
                status: 'completed', 
                progress: 100,
                summary: `Generated painting ${index + 1} for "${title.title}"`,
                image_url: `https://picsum.photos/300/300?random=${painting.id}`
              } : p
            );
            savePaintings(updatedPaintings);
          }, (index + 1) * 8000);
        });
      };
      
      const getStatusDisplay = (status) => {
        switch (status) {
          case 'creating_prompt':
            return { text: 'Creating Prompt', color: '#3b82f6', progress: 25 };
          case 'prompt_created':
            return { text: 'Prompt Ready', color: '#10b981', progress: 50 };
          case 'creating_image':
            return { text: 'Generating Image', color: '#f59e0b', progress: 75 };
          case 'completed':
            return { text: 'Completed', color: '#10b981', progress: 100 };
          default:
            return { text: 'Pending', color: '#9ca3af', progress: 0 };
        }
      };
      
      return React.createElement('div', { style: { marginTop: '2rem' } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' } },
          React.createElement('h3', { style: { fontSize: '1.125rem', fontWeight: '600', color: '#111827' } }, 'Paintings'),
          React.createElement('button', {
            onClick: handleGenerate,
            disabled: isGenerating,
            style: {
              padding: '12px 24px',
              background: isGenerating ? '#9ca3af' : '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: isGenerating ? 'not-allowed' : 'pointer'
            }
          }, isGenerating ? 'Generating...' : 'Generate Paintings')
        ),
        
        error && React.createElement('div', { 
          style: { 
            background: '#fef2f2', 
            border: '1px solid #fecaca', 
            color: '#dc2626', 
            padding: '12px', 
            borderRadius: '6px',
            marginBottom: '1rem'
          } 
        }, error),
        
        // Paintings Grid
        paintings.length === 0 ? 
          React.createElement('div', { style: { textAlign: 'center', padding: '3rem', color: '#6b7280' } },
            React.createElement('p', { style: { fontSize: '1.125rem', marginBottom: '0.5rem' } }, 'No paintings generated yet.'),
            React.createElement('p', { style: { color: '#9ca3af' } }, 'Click "Generate Paintings" to get started!')
          ) :
          React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' } },
            paintings.map(painting => {
              const statusInfo = getStatusDisplay(painting.status);
              
              return React.createElement('div', { 
                key: painting.id, 
                style: { 
                  background: 'white', 
                  borderRadius: '8px', 
                  border: '1px solid #e5e7eb', 
                  padding: '1.5rem' 
                } 
              },
                // Status and Progress
                React.createElement('div', { style: { marginBottom: '1rem' } },
                  React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' } },
                    React.createElement('span', { 
                      style: { 
                        padding: '4px 8px', 
                        background: statusInfo.color + '20', 
                        color: statusInfo.color, 
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      } 
                    }, statusInfo.text),
                    painting.status === 'completed' && React.createElement('span', { style: { color: '#10b981', fontSize: '1.5rem' } }, '✓'),
                    painting.status === 'failed' && React.createElement('span', { style: { color: '#ef4444', fontSize: '1.5rem' } }, '✗')
                  ),
                  React.createElement('div', { style: { width: '100%', background: '#f3f4f6', borderRadius: '4px', height: '8px' } },
                    React.createElement('div', { 
                      style: { 
                        width: `${statusInfo.progress}%`, 
                        height: '100%', 
                        background: statusInfo.color, 
                        borderRadius: '4px',
                        transition: 'width 0.5s ease'
                      } 
                    })
                  )
                ),
                
                // Painting Content
                painting.status === 'completed' && painting.image_url && 
                  React.createElement('div', { style: { marginBottom: '1rem' } },
                    React.createElement('img', {
                      src: painting.image_url,
                      alt: 'Generated painting',
                      style: { width: '100%', height: '200px', objectFit: 'cover', borderRadius: '6px' }
                    })
                  ),
                
                // Painting Details
                painting.summary && 
                  React.createElement('div', { style: { marginBottom: '1rem' } },
                    React.createElement('p', { style: { fontSize: '0.875rem', color: '#6b7280' } }, painting.summary)
                  ),
                
                // Timestamp
                React.createElement('div', { style: { fontSize: '0.75rem', color: '#9ca3af' } },
                  new Date(painting.created_at).toLocaleString()
                )
              );
            })
          )
      );
    };
    
    // Render the React app
    ReactDOM.render(React.createElement(App), root);
    console.log('Complete React app rendered successfully');
    
  } else {
    console.error('Root element not found');
  }
}); 