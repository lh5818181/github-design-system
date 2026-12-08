// Este é o ponto de entrada principal (Export Hub) do Design System.
// Exporta todos os componentes do sistema, organizados por nível do Atomic Design.

// ---------------------------
// 1. ÁTOMOS
// ---------------------------

// Componentes de base (Atoms)
export * from './components/atoms/Alert';
export * from './components/atoms/Badge';
export * from './components/atoms/Breadcrumb';
export * from './components/atoms/Button';
export * from './components/atoms/Divider';
export * from './components/atoms/Icon';
export * from './components/atoms/Image';
export * from './components/atoms/Input';
export * from './components/atoms/Link';
export * from './components/atoms/Text';

// ---------------------------
// 2. MOLÉCULAS
// ---------------------------

// Componentes compostos (Molecules)
export * from './components/molecules/ButtonIcon';
export * from './components/molecules/Dropdown';
export * from './components/molecules/IssueLabel';
export * from './components/molecules/MenuItem';
export * from './components/molecules/Pagination';
export * from './components/molecules/Search';
export * from './components/molecules/Tabs';

// ---------------------------
// 3. ORGANISMOS
// ---------------------------

// Seções complexas da interface (Organisms)
export * from './components/organisms/Header';
export * from './components/organisms/IssueList';
// IssueListItem é exportado por nome para evitar conflito com o
// `export type { IssueListItemProps }` reexportado por IssueList.
export { IssueListItem } from './components/organisms/IssueListItem';
