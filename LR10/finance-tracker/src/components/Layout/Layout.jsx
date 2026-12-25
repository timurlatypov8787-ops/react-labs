import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const navigation = [
  { to: '/', label: 'Обзор', icon: '◫', end: true },
  { to: '/analytics', label: 'Аналитика', icon: '▥' },
  { to: '/add', label: 'Добавить операцию', icon: '+' },
];

export default function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand} aria-label="Финансы — главная">
          <span className={styles.brandMark}>₽</span>
          <span>fintrack</span>
        </NavLink>
        <nav className={styles.navigation} aria-label="Основная навигация">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.profile}>
          <span className={styles.avatar}>Т</span>
          <span className={styles.profileName}>Мой бюджет</span>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>fintrack · Личный финансовый учёт</span>
        <span>Данные хранятся на этом устройстве</span>
      </footer>
    </div>
  );
}
