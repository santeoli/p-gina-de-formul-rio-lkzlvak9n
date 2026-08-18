import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Mail, ShieldCheck, Heart } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-md">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Coleta<span className="text-indigo-400">+</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Plataforma moderna para coleta inteligente de dados. Validação ágil, busca automática
              de endereço e painel completo para suas respostas.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Conexão criptografada e segura</span>
            </div>
          </div>

          {/* Col 2: Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/formulario" className="hover:text-white transition-colors">
                  Preencher Formulário
                </Link>
              </li>
              <li>
                <Link to="/submissoes" className="hover:text-white transition-colors">
                  Minhas Submissões
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Área de Login / Cadastro
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Contato & Suporte
            </h4>
            <p className="text-sm text-slate-400">
              Tem dúvidas ou precisa de ajuda técnica com suas submissões? Fale com nossa equipe.
            </p>
            <div className="flex items-center gap-2 text-sm text-indigo-400 font-medium">
              <Mail className="w-4 h-4" />
              <a href="mailto:contato@coletamais.com.br" className="hover:underline">
                contato@coletamais.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2024 Coleta+ — Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido com <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> e
            alta tecnologia
          </p>
        </div>
      </div>
    </footer>
  )
}
