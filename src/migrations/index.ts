import * as migration_20261217_192400_inicial from './20261217_192400_inicial';
import * as migration_20261217_231019_storage_s3 from './20261217_231019_storage_s3';

export const migrations = [
  {
    up: migration_20261217_192400_inicial.up,
    down: migration_20261217_192400_inicial.down,
    name: '20261217_192400_inicial',
  },
  {
    up: migration_20261217_231019_storage_s3.up,
    down: migration_20261217_231019_storage_s3.down,
    name: '20261217_231019_storage_s3'
  },
];
