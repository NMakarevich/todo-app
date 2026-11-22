import { createMonth } from '../../components/Month/Month.ts';
import { createSelect } from '../../components/Selects/Selects.ts';
import './CalendarPage.css';

export const createCalendarPage = (): HTMLElement => {
  const page = document.createElement('div');
  page.className = 'calendar-page';

  let currentYear = new Date().getFullYear();
  let currentMonth = new Date().getMonth() + 1;

  const controls = document.createElement('div');
  controls.className = 'calendar-controls';

  const yearsOptions = [];
  for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    yearsOptions.push({ value: String(i), label: String(i) });
  }

  const monthsOptions = [
    { value: '1', label: 'Январь' },
    { value: '2', label: 'Февраль' },
    { value: '3', label: 'Март' },
    { value: '4', label: 'Апрель' },
    { value: '5', label: 'Май' },
    { value: '6', label: 'Июнь' },
    { value: '7', label: 'Июль' },
    { value: '8', label: 'Август' },
    { value: '9', label: 'Сентябрь' },
    { value: '10', label: 'Октябрь' },
    { value: '11', label: 'Ноябрь' },
    { value: '12', label: 'Декабрь' },
  ];

  const monthContainer = document.createElement('div');
  monthContainer.className = 'calendar-month-container';

  const renderCalendar = () => {
    monthContainer.replaceChildren();
    const calendar = createMonth(currentYear, currentMonth);
    monthContainer.append(calendar);
  };

  const yearSelect = createSelect(yearsOptions, String(currentYear), (val) => {
    currentYear = Number(val);
    renderCalendar();
  });

  const monthSelect = createSelect(monthsOptions, monthsOptions[currentMonth - 1].label, (val) => {
    currentMonth = Number(val);
    renderCalendar();
  });

  controls.append(yearSelect, monthSelect);
  page.append(controls, monthContainer);

  renderCalendar();

  return page;
};
