import { create } from 'zustand'

const useAuthStore = create((set) => ({
    usuario: null,
    token: sessionStorage.getItem('token'),

    iniciarSesion: (usuario, token) => {
        sessionStorage.setItem('token', token)
        set({ usuario, token })
    },

    cerrarSesion: () => {
        sessionStorage.removeItem('token')
        set({ usuario: null, token: null })
    }
}))

export default useAuthStore
