# Портфолио с фильтрами

Домашнее задание Нетологии, курс RA-16 «React»: блок «События и состояние».
Задание: https://github.com/netology-code/ra16-homeworks/tree/ra-new/events-state/filter

## Демо

https://jusnd.github.io/ra16-events-state-filter/

Сайт опубликован через GitHub Pages из ветки `gh-pages` (собранный `dist`).

## Описание

Приложение отображает портфолио проектов с фильтрацией по категориям:
**All**, **Websites**, **Flayers**, **Business Cards**.

Архитектура — три компонента:

- `Portfolio` — классовый компонент с состоянием. Хранит активный фильтр
  (`state.selected`), список проектов и список категорий. Фильтрует проекты
  и передаёт данные и обработчики дочерним компонентам.
- `Toolbar` — функциональный компонент. Получает `filters`, `selected`,
  `onSelectFilter` и отображает кнопки-фильтры; активный фильтр выделен.
- `ProjectList` — функциональный компонент. Получает `projects`
  и отображает карточки проектов.

Данные передаются сверху вниз через пропсы, выбор фильтра — снизу вверх
через callback `onSelectFilter`.

## Запуск

```bash
npm install
npm run dev
```

После запуска откройте адрес из консоли (обычно http://localhost:5173).

Сборка production-версии:

```bash
npm run build
npm run preview
```

## Структура

```
src/
  components/
    Portfolio.jsx    — компонент с состоянием (класс)
    Toolbar.jsx      — панель фильтров (функция)
    ProjectList.jsx  — список проектов (функция)
  data/
    projects.js      — набор данных проектов
  App.jsx            — точка сборки
  App.css            — стили (тёмная тема, masonry-сетка)
```
