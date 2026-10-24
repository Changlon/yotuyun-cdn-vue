export const proxy = {
	'/dev/': {
		target: 'http://127.0.0.1:8001',
		// target: 'https://ytlink.yotuyun.com',
		changeOrigin: true,
		rewrite: (path: string) => path.replace(/^\/dev/, '/')
		// rewrite: (path: string) => path.replace(/^\/dev/, '/api')
	},

	'/prod/': {
		target: 'https://ytlink.yotuyun.com',
		changeOrigin: true,
		rewrite: (path: string) => path.replace(/^\/prod/, '/api')
	}
};
