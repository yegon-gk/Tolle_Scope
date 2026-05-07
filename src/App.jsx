import { useMemo, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

import { useThemeStore } from './store/themeStore'
import { useAuthStore } from './store/authStore'

import Navbar from './components/Navbar'
import ChatWidget from './components/ChatWidget'

import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Media from './pages/Media'
import Contact from './pages/Contact'

import AdminSidebar from './admin/components/AdminSidebar'
import Dashboard from './admin/pages/Dashboard'
import ArticlesAdmin from './admin/pages/ArticlesAdmin'
import MediaAdmin from './admin/pages/MediaAdmin'
import CommentsAdmin from './admin/pages/CommentsAdmin'
import UsersAdmin from './admin/pages/UsersAdmin'
import SiteSettings from './admin/pages/SiteSettings'

function AdminLayout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '32px', overflowX: 'auto', background: 'var(--bg)' }}>
        {children}
      </div>
    </div>
  )
}

export default function App() {
  const { mode } = useThemeStore()

  const muiTheme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: '#1D9E75' },
      secondary: { main: '#185FA5' },
      background: {
        default: mode === 'dark' ? '#0f0f0e' : '#f8f7f4',
        paper:   mode === 'dark' ? '#1a1a18' : '#ffffff',
      },
    },
    typography: { fontFamily: '"DM Sans", system-ui, sans-serif' },
    shape: { borderRadius: 10 },
    components: {
      MuiButton: { styleOverrides: { root: { textTransform: 'none' } } },
    },
  }), [mode])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [mode])

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/about"          element={<About />} />
          <Route path="/blog"           element={<Blog />} />
          <Route path="/blog/:id"       element={<BlogPost />} />
          <Route path="/media"          element={<Media />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/admin"          element={<AdminLayout><Dashboard /></AdminLayout>} />
          <Route path="/admin/articles" element={<AdminLayout><ArticlesAdmin /></AdminLayout>} />
          <Route path="/admin/media"    element={<AdminLayout><MediaAdmin /></AdminLayout>} />
          <Route path="/admin/comments" element={<AdminLayout><CommentsAdmin /></AdminLayout>} />
          <Route path="/admin/users"    element={<AdminLayout><UsersAdmin /></AdminLayout>} />
          <Route path="/admin/settings" element={<AdminLayout><SiteSettings /></AdminLayout>} />
          <Route path="*"               element={<Navigate to="/" replace />} />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
    </ThemeProvider>
  )
}