import GameSavingLoader from '../js/game.js';

test('loads game saving', async() => {
  const saving = await GameSavingLoader.load();

  expect(saving).toEqual({
    id: 9,
    created: 1546300800,
    userInfo: {
      id: 1,
      name: 'Hitman',
      level: 10,
      points: 2000
    }
  });
});

test('handles load error', async() => {
  const readerPath = '../js/reader.js';
  const read = require(readerPath).default;
  const originalRead = read;

  Object.defineProperty(require(readerPath), 'default', {
    get: () => () => Promise.reject(new Error('error')),
    configurable: true
  });

  await expect(GameSavingLoader.load()).rejects.toThrow('error');

  Object.defineProperty(require(readerPath), 'default', {
    get: () => originalRead,
    configurable: true
  });
});