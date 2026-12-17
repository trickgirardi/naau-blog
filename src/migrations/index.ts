import * as migration_20261217_192400_inicial from './20261217_192400_inicial';

export const migrations = [
  {
    up: migration_20261217_192400_inicial.up,
    down: migration_20261217_192400_inicial.down,
    name: '20261217_192400_inicial'
  },
];
