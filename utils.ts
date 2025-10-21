import { ProjectStatus } from './types';

export const translateProjectStatus = (status: ProjectStatus): string => {
  switch (status) {
    case ProjectStatus.Open:
      return 'Aberto';
    case ProjectStatus.InProgress:
      return 'Em Andamento';
    case ProjectStatus.Delivered:
      return 'Entregue';
    case ProjectStatus.Completed:
      return 'Concluído';
    case ProjectStatus.Closed:
      return 'Fechado';
    default:
      return status;
  }
};
