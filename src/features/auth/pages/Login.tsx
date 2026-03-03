import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, LogIn, ShieldCheck } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import '../styles/login.css'

export function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password })
            if (error) throw error
            window.location.href = '/'
        } catch (error: any) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-glow-1" />
            <div className="login-glow-2" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="login-card"
            >
                <div className="text-center">
                    <div className="login-logo-container">
                        <img src="/assets/Logo-SR.svg" alt="Smart Repasses" className="w-24 h-auto" />
                    </div>
                    <h1 className="text-3xl font-[900] text-[#0C0C0C] uppercase tracking-tighter mb-2">Entrar na Rede</h1>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-10">Acesso exclusivo B2B</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="login-input-group">
                        <label className="login-label">Email Corporativo</label>
                        <div className="login-input-wrapper">
                            <Mail className="login-icon" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="login-input"
                                placeholder="ex: seu@email.com.br"
                                required
                            />
                        </div>
                    </div>

                    <div className="login-input-group">
                        <label className="login-label">Senha de Acesso</label>
                        <div className="login-input-wrapper">
                            <Lock className="login-icon" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="login-input"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Autenticando...' : (
                            <>
                                Entrar no Ecossistema
                                <LogIn className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>

                <div className="login-footer">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <ShieldCheck className="w-5 h-5 text-primary" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#0C0C0C]">Conexão Criptografada</span>
                    </div>
                    <p className="login-footer-text">
                        © 2024 <span className="login-footer-highlight font-black">Smart Repasses</span>. Plataforma exclusiva para <span className="font-black">Lojistas Automotivos</span>. Proibida reprodução não autorizada.
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
