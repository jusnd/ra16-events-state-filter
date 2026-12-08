import { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import { projects } from '../data/projects';

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    // Полный список проектов хранится в поле класса, а не в state,
    // потому что он никогда не меняется — React не должен за ним следить.
    this.projects = projects;
    // Уникальные категории + "All" в начале
    this.filters = ['All', ...new Set(projects.map((p) => p.category))];
    // Единственное состояние приложения — активный фильтр
    this.state = { selected: 'All' };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  render() {
    const { selected } = this.state;
    const filtered =
      selected === 'All'
        ? this.projects
        : this.projects.filter((p) => p.category === selected);

    return (
      <div className="portfolio">
        <Toolbar
          filters={this.filters}
          selected={selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={filtered} />
      </div>
    );
  }
}
