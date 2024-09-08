/*
 * Copyright (c) 2022-2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

import './style/index.css';
import 'normalize.css/normalize.css';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/popover2/lib/css/blueprint-popover2.css';
import '@blueprintjs/select/lib/css/blueprint-select.css';
import '@blueprintjs/table/lib/css/table.css';

import ReactDOM from 'react-dom';
import {HomePage} from './components/HomePage';

const i = [4, 3, 2, 1]
const s = ['ciao', 'lillo']

const teachers = [
  {
    name: 'Piero',
    surname: 'Primo',
    subject: 'matematica'
  }
]

ReactDOM.render(<HomePage/>,
  document.querySelector('#root'));