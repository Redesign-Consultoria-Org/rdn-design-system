import type * as React from 'react';

/** Lucide icon name in kebab-case ("wallet", "circle-alert") or a lucide-react component. */
export type IconRef = string | React.ComponentType<any>;

export interface LogoProps { variant?: 'lockup' | 'symbol' | 'wordmark' | 'full'; height?: number; className?: string; style?: React.CSSProperties }
export declare function Logo(props: LogoProps): React.ReactElement;

export interface IconProps { name?: string; as?: React.ComponentType<any>; size?: 16 | 20 | 24 | number; strokeWidth?: number; label?: string; className?: string; style?: React.CSSProperties }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ThemeToggleProps { onChange?: (theme: 'dark' | 'light') => void; className?: string }
export declare function ThemeToggle(props: ThemeToggleProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md' | 'lg'; icon?: IconRef; iconRight?: IconRef; loading?: boolean; block?: boolean; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: IconRef; label: string; variant?: 'ghost' | 'secondary'; size?: 'sm' | 'md' }
export declare function IconButton(props: IconButtonProps): React.ReactElement;

export interface BadgeProps { tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'; dot?: boolean; icon?: IconRef; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;

export interface FieldProps { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; optional?: boolean; htmlFor?: string; children?: React.ReactNode }
export declare function Field(props: FieldProps): React.ReactElement;

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; optional?: boolean; icon?: IconRef; size?: 'sm' | 'md' | 'lg'; multiline?: boolean }
export declare function Input(props: InputProps): React.ReactElement;

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> { options: Array<string | { value: string; label: string }>; placeholder?: string; label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; optional?: boolean; size?: 'sm' | 'md' | 'lg' }
export declare function Select(props: SelectProps): React.ReactElement;

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode; description?: React.ReactNode; indeterminate?: boolean }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode }
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface NavItem { id: string; label: string; icon?: IconRef; href?: string; badge?: number | string; children?: NavItem[] }
export interface NavSection { section: string }

export interface SidebarProps { items: Array<NavItem | NavSection>; activeId?: string; onNavigate?: (id: string, item: NavItem) => void; collapsed?: boolean; appName?: string; appTag?: string; footer?: React.ReactNode; className?: string }
export declare function Sidebar(props: SidebarProps): React.ReactElement;

export interface TopbarProps { breadcrumbs?: Array<{ label: string; href?: string }>; user?: { name: string; role?: string }; actions?: React.ReactNode; onToggleSidebar?: () => void; showLogo?: boolean; search?: boolean; searchPlaceholder?: string; onUserClick?: () => void }
export declare function Topbar(props: TopbarProps): React.ReactElement;

export interface AppShellProps { sidebar: Omit<SidebarProps, 'collapsed' | 'activeId' | 'onNavigate'>; topbar?: Omit<TopbarProps, 'onToggleSidebar'>; activeId?: string; defaultActive?: string; onNavigate?: (id: string, item: NavItem) => void; collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void; children?: React.ReactNode | ((activeId: string) => React.ReactNode); style?: React.CSSProperties }
export declare function AppShell(props: AppShellProps): React.ReactElement;

export interface PageHeaderProps { title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; tabs?: React.ReactNode }
export declare function PageHeader(props: PageHeaderProps): React.ReactElement;

export interface TabsProps { items: Array<{ id: string; label: string; count?: number; icon?: IconRef }>; value?: string; defaultValue?: string; onChange?: (id: string) => void }
export declare function Tabs(props: TabsProps): React.ReactElement;

export interface CardProps { title?: React.ReactNode; subtitle?: React.ReactNode; actions?: React.ReactNode; flush?: boolean; children?: React.ReactNode; style?: React.CSSProperties }
export declare function Card(props: CardProps): React.ReactElement;

export interface KpiCardProps { label: string; value: React.ReactNode; delta?: string; trend?: 'up' | 'down' | 'flat'; hint?: string; icon?: IconRef; spark?: number[] }
export declare function KpiCard(props: KpiCardProps): React.ReactElement;

export interface BarChartProps { labels: string[]; series: Array<{ name: string; data: number[] }>; height?: number; format?: (v: number) => string; formatValue?: (v: number) => string; label?: string }
export declare function BarChart(props: BarChartProps): React.ReactElement;

export interface DataTableColumn<Row = any> { key: string; label: string; align?: 'left' | 'right'; width?: number | string; sortable?: boolean; muted?: boolean; render?: (value: any, row: Row) => React.ReactNode }
export interface DataTableProps<Row = any> { columns: DataTableColumn<Row>[]; rows: Row[]; rowKey?: string; selectable?: boolean; onSelectionChange?: (ids: string[]) => void; onRowClick?: (row: Row) => void; defaultSort?: string; empty?: React.ReactNode; footer?: React.ReactNode | false }
export declare function DataTable(props: DataTableProps): React.ReactElement;

export interface AlertProps { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: React.ReactNode; action?: React.ReactNode; children?: React.ReactNode }
export declare function Alert(props: AlertProps): React.ReactElement;

export interface LoginScreenProps { appName?: string; onSubmit?: (v: { email: string; password: string }) => void; title?: string; description?: string; headline?: string; subline?: string; error?: string; loading?: boolean; sso?: boolean; onSso?: () => void; forgotHref?: string; /** Assinatura das submarcas no pé da página (padrão: true). */ submarcas?: boolean }
export declare function LoginScreen(props: LoginScreenProps): React.ReactElement;

export interface MoneyProps { value: number; decimals?: number; currency?: string }
/** Valor em reais (R$ 1.234,56) com algarismos tabulares e espaço normal. */
export declare function Money(props: MoneyProps): React.ReactElement;

/** Aplica o tema salvo (padrão: dark). Chamar antes do primeiro render. */
export declare function initTheme(): 'dark' | 'light';
export declare function setTheme(theme: 'dark' | 'light'): void;
export declare function getTheme(): 'dark' | 'light';
export declare function useTheme(): 'dark' | 'light';
/** Aponta os arquivos de logo fora do Design System (ex.: /assets/logos/...). */
export declare function setAssets(map: Partial<{ symbol: string; wordmarkLight: string; wordmarkDark: string; full: string; submarcas: string }>): void;

declare global { interface Window { RDN: { Logo: typeof Logo; Icon: typeof Icon; ThemeToggle: typeof ThemeToggle; Button: typeof Button; IconButton: typeof IconButton; Badge: typeof Badge; Field: typeof Field; Input: typeof Input; Select: typeof Select; Checkbox: typeof Checkbox; Switch: typeof Switch; AppShell: typeof AppShell; Sidebar: typeof Sidebar; Topbar: typeof Topbar; PageHeader: typeof PageHeader; Tabs: typeof Tabs; Card: typeof Card; KpiCard: typeof KpiCard; BarChart: typeof BarChart; DataTable: typeof DataTable; Alert: typeof Alert; LoginScreen: typeof LoginScreen; Money: typeof Money; initTheme: typeof initTheme; setTheme: typeof setTheme; getTheme: typeof getTheme; useTheme: typeof useTheme; setAssets: typeof setAssets } } }
