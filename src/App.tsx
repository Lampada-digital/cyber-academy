
import { useState } from 'react'
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  ClipboardCheck,
  Award,
  Wallet,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  LogOut,
  ChevronRight,
  ShieldCheck
} from 'lucide-react'

const modules = [
  { name: 'Visão geral', icon: LayoutDashboard },
  { name: 'Alunos', icon: GraduationCap },
  { name: 'Professores', icon: Users },
  { name: 'Cursos', icon: BookOpen },
  { name: 'Avaliações', icon: ClipboardCheck },
  { name: 'Certificados', icon: Award },
  { name: 'Financeiro', icon: Wallet },
  { name: 'Loja de cursos', icon: ShoppingCart },
  { name: 'Relatórios', icon: BarChart3 },
  { name: 'Configurações', icon: Settings }
]

export default function App() {
  const [active, setActive] = useState('Visão geral')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={27} />
          </div>
          <div>
            <strong>CYBER ACADEMY</strong>
            <span>EDUCAÇÃO DIGITAL</span>
          </div>
        </div>

        <div className="menu-label">INSTITUIÇÃO</div>

        <nav>
          {modules.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? 'selected' : ''}`}
                onClick={() => {
                  setActive(item.name)
                  setMenuOpen(false)
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {active === item.name && <ChevronRight size={16} />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">AD</div>
          <div className="user-info">
            <strong>Administrador</strong>
            <span>Superadministrador</span>
          </div>
          <LogOut size={18} />
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Instituição <span>/</span> {active}
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="Pesquisar">
              <Search size={19} />
            </button>
            <button className="icon-button" aria-label="Notificações">
              <Bell size={19} />
            </button>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <span className="eyebrow">PAINEL INSTITUCIONAL</span>
              <h1>{active}</h1>
              <p>
                Bem-vindo à Cyber Academy. Gerencie sua instituição
                em um único ambiente.
              </p>
            </div>
            <div className="date-label">CYBER ACADEMY • EST. 2022</div>
          </div>

          {active === 'Visão geral' ? (
            <>
              <div className="stats">
                <Stat title="Total de alunos" value="0" detail="Alunos cadastrados" icon={GraduationCap} />
                <Stat title="Professores" value="0" detail="Corpo docente" icon={Users} />
                <Stat title="Cursos ativos" value="0" detail="Cursos disponíveis" icon={BookOpen} />
                <Stat title="Receita" value="R$ 0,00" detail="Total recebido" icon={Wallet} />
              </div>

              <div className="dashboard-grid">
                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Atividade acadêmica</h2>
                      <p>Resumo da instituição</p>
                    </div>
                    <BarChart3 size={21} />
                  </div>
                  <div className="empty-state">
                    <GraduationCap size={36} />
                    <strong>Sua instituição está começando</strong>
                    <span>Quando cadastrar alunos e cursos, os dados aparecerão aqui.</span>
                  </div>
                </div>

                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Acesso rápido</h2>
                      <p>Principais operações</p>
                    </div>
                  </div>

                  <div className="quick-actions">
                    {['Alunos', 'Professores', 'Cursos', 'Financeiro'].map(name => (
                      <button key={name} onClick={() => setActive(name)}>
                        <span>{name}</span>
                        <ChevronRight size={17} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="panel module-panel">
              <div className="empty-state">
                <BookOpen size={38} />
                <h2>Módulo {active}</h2>
                <p>
                  Esta área está preparada para receber as funcionalidades
                  do sistema acadêmico.
                </p>
                <span>Próxima fase: integração com o banco de dados.</span>
              </div>
            </div>
          )}

          <footer>
            CYBER ACADEMY © 2026 · SISTEMA DE GESTÃO EDUCACIONAL
          </footer>
        </section>
      </main>
    </div>
  )
}

function Stat({ title, value, detail, icon: Icon }: {
  title: string
  value: string
  detail: string
  icon: React.ElementType
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <Icon size={21} />
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  )
}
