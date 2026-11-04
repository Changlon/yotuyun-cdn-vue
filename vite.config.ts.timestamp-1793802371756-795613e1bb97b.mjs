// vite.config.ts
import { fileURLToPath, URL } from "node:url";
import vue from "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/node_modules/.pnpm/@vitejs+plugin-vue@5.2.1_vite@5.4.11_@types+node@20.17.12_sass@1.81.0_terser@5.37.0__vue@3.5.13_typescript@5.5.4_/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueJsx from "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/node_modules/.pnpm/@vitejs+plugin-vue-jsx@4.1.1_vite@5.4.11_@types+node@20.17.12_sass@1.81.0_terser@5.37.0__vue@3.5.13_typescript@5.5.4_/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs";
import compression from "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/node_modules/.pnpm/vite-plugin-compression@0.5.1_vite@5.4.11_@types+node@20.17.12_sass@1.81.0_terser@5.37.0_/node_modules/vite-plugin-compression/dist/index.mjs";
import { visualizer } from "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/node_modules/.pnpm/rollup-plugin-visualizer@5.14.0_rollup@4.30.1/node_modules/rollup-plugin-visualizer/dist/plugin/index.js";

// src/config/proxy.ts
var proxy = {
  "/dev/": {
    // target: 'http://127.0.0.1:8001',
    target: "https://ytlink.yotuyun.com",
    changeOrigin: true,
    // rewrite: (path: string) => path.replace(/^\/dev/, '/')
    rewrite: (path) => path.replace(/^\/dev/, "/api")
  },
  "/prod/": {
    target: "https://ytlink.yotuyun.com",
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/prod/, "/api")
  }
};

// vite.config.ts
import { cool } from "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/node_modules/.pnpm/@cool-vue+vite-plugin@7.2.7/node_modules/@cool-vue/vite-plugin/dist/index.js";
var __vite_injected_original_import_meta_url = "file:///Users/zhuanzmima0000/workplace_2026/yotuyun/cdn/yotuyun-cdn/yotuyun-cdn-vue/vite.config.ts";
function toPath(dir) {
  return fileURLToPath(new URL(dir, __vite_injected_original_import_meta_url));
}
var vite_config_default = ({ mode }) => {
  const isDev = mode === "development";
  return {
    plugins: [
      vue(),
      compression(),
      vueJsx(),
      // vueDevTools(),
      cool({
        type: "admin",
        proxy,
        eps: {
          enable: true
        }
      }),
      visualizer({
        open: false,
        gzipSize: true,
        brotliSize: true
      })
    ],
    base: "/",
    server: {
      port: 9e3,
      proxy,
      hmr: {
        overlay: true
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          charset: false,
          api: "modern-compiler"
        }
      }
    },
    resolve: {
      alias: {
        "/@": toPath("./src"),
        "/$": toPath("./src/modules"),
        "/#": toPath("./src/plugins"),
        "/~": toPath("./packages")
      }
    },
    esbuild: {
      // drop: isDev ? [] : ["console", "debugger"]
    },
    build: {
      minify: "esbuild",
      // terserOptions: {
      // 	compress: {
      // 		drop_console: true,
      // 		drop_debugger: true
      // 	}
      // },
      sourcemap: isDev,
      rollupOptions: {
        output: {
          chunkFileNames: "static/js/[name]-[hash].js",
          entryFileNames: "static/js/[name]-[hash].js",
          assetFileNames: "static/[ext]/[name]-[hash].[ext]",
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (!["@cool-vue/crud"].find((e) => id.includes(e))) {
                if (id.includes("prettier")) {
                  return;
                }
                return id.toString().split("node_modules/")[1].replace(".pnpm/", "").split("/")[0];
              } else {
                return "comm";
              }
            }
          }
        }
      }
    }
  };
};
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiLCAic3JjL2NvbmZpZy9wcm94eS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy96aHVhbnptaW1hMDAwMC93b3JrcGxhY2VfMjAyNi95b3R1eXVuL2Nkbi95b3R1eXVuLWNkbi95b3R1eXVuLWNkbi12dWVcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy96aHVhbnptaW1hMDAwMC93b3JrcGxhY2VfMjAyNi95b3R1eXVuL2Nkbi95b3R1eXVuLWNkbi95b3R1eXVuLWNkbi12dWUvdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL3podWFuem1pbWEwMDAwL3dvcmtwbGFjZV8yMDI2L3lvdHV5dW4vY2RuL3lvdHV5dW4tY2RuL3lvdHV5dW4tY2RuLXZ1ZS92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGZpbGVVUkxUb1BhdGgsIFVSTCB9IGZyb20gJ25vZGU6dXJsJztcbmltcG9ydCB7IENvbmZpZ0VudiwgVXNlckNvbmZpZyB9IGZyb20gJ3ZpdGUnO1xuaW1wb3J0IHZ1ZSBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUnO1xuaW1wb3J0IHZ1ZUpzeCBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUtanN4JztcbmltcG9ydCB2dWVEZXZUb29scyBmcm9tICd2aXRlLXBsdWdpbi12dWUtZGV2dG9vbHMnO1xuaW1wb3J0IGNvbXByZXNzaW9uIGZyb20gJ3ZpdGUtcGx1Z2luLWNvbXByZXNzaW9uJztcbmltcG9ydCB7IHZpc3VhbGl6ZXIgfSBmcm9tICdyb2xsdXAtcGx1Z2luLXZpc3VhbGl6ZXInO1xuaW1wb3J0IHsgcHJveHkgfSBmcm9tICcuL3NyYy9jb25maWcvcHJveHknO1xuaW1wb3J0IHsgY29vbCB9IGZyb20gJ0Bjb29sLXZ1ZS92aXRlLXBsdWdpbic7XG5cbmZ1bmN0aW9uIHRvUGF0aChkaXI6IHN0cmluZykge1xuXHRyZXR1cm4gZmlsZVVSTFRvUGF0aChuZXcgVVJMKGRpciwgaW1wb3J0Lm1ldGEudXJsKSk7XG59XG5cbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWdcbmV4cG9ydCBkZWZhdWx0ICh7IG1vZGUgfTogQ29uZmlnRW52KTogVXNlckNvbmZpZyA9PiB7XG5cdGNvbnN0IGlzRGV2ID0gbW9kZSA9PT0gJ2RldmVsb3BtZW50JztcblxuXHRyZXR1cm4ge1xuXHRcdHBsdWdpbnM6IFtcblx0XHRcdHZ1ZSgpLFxuXHRcdFx0Y29tcHJlc3Npb24oKSxcblx0XHRcdHZ1ZUpzeCgpLFxuXHRcdFx0Ly8gdnVlRGV2VG9vbHMoKSxcblx0XHRcdGNvb2woe1xuXHRcdFx0XHR0eXBlOiAnYWRtaW4nLFxuXHRcdFx0XHRwcm94eSxcblx0XHRcdFx0ZXBzOiB7XG5cdFx0XHRcdFx0ZW5hYmxlOiB0cnVlXG5cdFx0XHRcdH1cblx0XHRcdH0pLFxuXHRcdFx0dmlzdWFsaXplcih7XG5cdFx0XHRcdG9wZW46IGZhbHNlLFxuXHRcdFx0XHRnemlwU2l6ZTogdHJ1ZSxcblx0XHRcdFx0YnJvdGxpU2l6ZTogdHJ1ZVxuXHRcdFx0fSlcblx0XHRdLFxuXHRcdGJhc2U6ICcvJyxcblx0XHRzZXJ2ZXI6IHtcblx0XHRcdHBvcnQ6IDkwMDAsXG5cdFx0XHRwcm94eSxcblx0XHRcdGhtcjoge1xuXHRcdFx0XHRvdmVybGF5OiB0cnVlXG5cdFx0XHR9XG5cdFx0fSxcblx0XHRjc3M6IHtcblx0XHRcdHByZXByb2Nlc3Nvck9wdGlvbnM6IHtcblx0XHRcdFx0c2Nzczoge1xuXHRcdFx0XHRcdGNoYXJzZXQ6IGZhbHNlLFxuXHRcdFx0XHRcdGFwaTogJ21vZGVybi1jb21waWxlcidcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH0sXG5cdFx0cmVzb2x2ZToge1xuXHRcdFx0YWxpYXM6IHtcblx0XHRcdFx0Jy9AJzogdG9QYXRoKCcuL3NyYycpLFxuXHRcdFx0XHQnLyQnOiB0b1BhdGgoJy4vc3JjL21vZHVsZXMnKSxcblx0XHRcdFx0Jy8jJzogdG9QYXRoKCcuL3NyYy9wbHVnaW5zJyksXG5cdFx0XHRcdCcvfic6IHRvUGF0aCgnLi9wYWNrYWdlcycpXG5cdFx0XHR9XG5cdFx0fSxcblx0XHRlc2J1aWxkOiB7XG5cdFx0XHQvLyBkcm9wOiBpc0RldiA/IFtdIDogW1wiY29uc29sZVwiLCBcImRlYnVnZ2VyXCJdXG5cdFx0fSxcblx0XHRidWlsZDoge1xuXHRcdFx0bWluaWZ5OiAnZXNidWlsZCcsXG5cdFx0XHQvLyB0ZXJzZXJPcHRpb25zOiB7XG5cdFx0XHQvLyBcdGNvbXByZXNzOiB7XG5cdFx0XHQvLyBcdFx0ZHJvcF9jb25zb2xlOiB0cnVlLFxuXHRcdFx0Ly8gXHRcdGRyb3BfZGVidWdnZXI6IHRydWVcblx0XHRcdC8vIFx0fVxuXHRcdFx0Ly8gfSxcblx0XHRcdHNvdXJjZW1hcDogaXNEZXYsXG5cdFx0XHRyb2xsdXBPcHRpb25zOiB7XG5cdFx0XHRcdG91dHB1dDoge1xuXHRcdFx0XHRcdGNodW5rRmlsZU5hbWVzOiAnc3RhdGljL2pzL1tuYW1lXS1baGFzaF0uanMnLFxuXHRcdFx0XHRcdGVudHJ5RmlsZU5hbWVzOiAnc3RhdGljL2pzL1tuYW1lXS1baGFzaF0uanMnLFxuXHRcdFx0XHRcdGFzc2V0RmlsZU5hbWVzOiAnc3RhdGljL1tleHRdL1tuYW1lXS1baGFzaF0uW2V4dF0nLFxuXHRcdFx0XHRcdG1hbnVhbENodW5rcyhpZCkge1xuXHRcdFx0XHRcdFx0aWYgKGlkLmluY2x1ZGVzKCdub2RlX21vZHVsZXMnKSkge1xuXHRcdFx0XHRcdFx0XHRpZiAoIVsnQGNvb2wtdnVlL2NydWQnXS5maW5kKGUgPT4gaWQuaW5jbHVkZXMoZSkpKSB7XG5cdFx0XHRcdFx0XHRcdFx0aWYgKGlkLmluY2x1ZGVzKCdwcmV0dGllcicpKSB7XG5cdFx0XHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHRcdFx0cmV0dXJuIGlkXG5cdFx0XHRcdFx0XHRcdFx0XHQudG9TdHJpbmcoKVxuXHRcdFx0XHRcdFx0XHRcdFx0LnNwbGl0KCdub2RlX21vZHVsZXMvJylbMV1cblx0XHRcdFx0XHRcdFx0XHRcdC5yZXBsYWNlKCcucG5wbS8nLCAnJylcblx0XHRcdFx0XHRcdFx0XHRcdC5zcGxpdCgnLycpWzBdO1xuXHRcdFx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0XHRcdHJldHVybiAnY29tbSc7XG5cdFx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdH07XG59O1xuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvemh1YW56bWltYTAwMDAvd29ya3BsYWNlXzIwMjYveW90dXl1bi9jZG4veW90dXl1bi1jZG4veW90dXl1bi1jZG4tdnVlL3NyYy9jb25maWdcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy96aHVhbnptaW1hMDAwMC93b3JrcGxhY2VfMjAyNi95b3R1eXVuL2Nkbi95b3R1eXVuLWNkbi95b3R1eXVuLWNkbi12dWUvc3JjL2NvbmZpZy9wcm94eS50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMvemh1YW56bWltYTAwMDAvd29ya3BsYWNlXzIwMjYveW90dXl1bi9jZG4veW90dXl1bi1jZG4veW90dXl1bi1jZG4tdnVlL3NyYy9jb25maWcvcHJveHkudHNcIjtleHBvcnQgY29uc3QgcHJveHkgPSB7XG5cdCcvZGV2Lyc6IHtcblx0XHQvLyB0YXJnZXQ6ICdodHRwOi8vMTI3LjAuMC4xOjgwMDEnLFxuXHRcdHRhcmdldDogJ2h0dHBzOi8veXRsaW5rLnlvdHV5dW4uY29tJyxcblx0XHRjaGFuZ2VPcmlnaW46IHRydWUsXG5cdFx0Ly8gcmV3cml0ZTogKHBhdGg6IHN0cmluZykgPT4gcGF0aC5yZXBsYWNlKC9eXFwvZGV2LywgJy8nKVxuXHRcdHJld3JpdGU6IChwYXRoOiBzdHJpbmcpID0+IHBhdGgucmVwbGFjZSgvXlxcL2Rldi8sICcvYXBpJylcblx0fSxcblxuXHQnL3Byb2QvJzoge1xuXHRcdHRhcmdldDogJ2h0dHBzOi8veXRsaW5rLnlvdHV5dW4uY29tJyxcblx0XHRjaGFuZ2VPcmlnaW46IHRydWUsXG5cdFx0cmV3cml0ZTogKHBhdGg6IHN0cmluZykgPT4gcGF0aC5yZXBsYWNlKC9eXFwvcHJvZC8sICcvYXBpJylcblx0fVxufTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBc1osU0FBUyxlQUFlLFdBQVc7QUFFemIsT0FBTyxTQUFTO0FBQ2hCLE9BQU8sWUFBWTtBQUVuQixPQUFPLGlCQUFpQjtBQUN4QixTQUFTLGtCQUFrQjs7O0FDTnVaLElBQU0sUUFBUTtBQUFBLEVBQy9iLFNBQVM7QUFBQTtBQUFBLElBRVIsUUFBUTtBQUFBLElBQ1IsY0FBYztBQUFBO0FBQUEsSUFFZCxTQUFTLENBQUMsU0FBaUIsS0FBSyxRQUFRLFVBQVUsTUFBTTtBQUFBLEVBQ3pEO0FBQUEsRUFFQSxVQUFVO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixjQUFjO0FBQUEsSUFDZCxTQUFTLENBQUMsU0FBaUIsS0FBSyxRQUFRLFdBQVcsTUFBTTtBQUFBLEVBQzFEO0FBQ0Q7OztBRE5BLFNBQVMsWUFBWTtBQVIyTyxJQUFNLDJDQUEyQztBQVVqVCxTQUFTLE9BQU8sS0FBYTtBQUM1QixTQUFPLGNBQWMsSUFBSSxJQUFJLEtBQUssd0NBQWUsQ0FBQztBQUNuRDtBQUdBLElBQU8sc0JBQVEsQ0FBQyxFQUFFLEtBQUssTUFBNkI7QUFDbkQsUUFBTSxRQUFRLFNBQVM7QUFFdkIsU0FBTztBQUFBLElBQ04sU0FBUztBQUFBLE1BQ1IsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBO0FBQUEsTUFFUCxLQUFLO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTjtBQUFBLFFBQ0EsS0FBSztBQUFBLFVBQ0osUUFBUTtBQUFBLFFBQ1Q7QUFBQSxNQUNELENBQUM7QUFBQSxNQUNELFdBQVc7QUFBQSxRQUNWLE1BQU07QUFBQSxRQUNOLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxNQUNiLENBQUM7QUFBQSxJQUNGO0FBQUEsSUFDQSxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTjtBQUFBLE1BQ0EsS0FBSztBQUFBLFFBQ0osU0FBUztBQUFBLE1BQ1Y7QUFBQSxJQUNEO0FBQUEsSUFDQSxLQUFLO0FBQUEsTUFDSixxQkFBcUI7QUFBQSxRQUNwQixNQUFNO0FBQUEsVUFDTCxTQUFTO0FBQUEsVUFDVCxLQUFLO0FBQUEsUUFDTjtBQUFBLE1BQ0Q7QUFBQSxJQUNEO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUixPQUFPO0FBQUEsUUFDTixNQUFNLE9BQU8sT0FBTztBQUFBLFFBQ3BCLE1BQU0sT0FBTyxlQUFlO0FBQUEsUUFDNUIsTUFBTSxPQUFPLGVBQWU7QUFBQSxRQUM1QixNQUFNLE9BQU8sWUFBWTtBQUFBLE1BQzFCO0FBQUEsSUFDRDtBQUFBLElBQ0EsU0FBUztBQUFBO0FBQUEsSUFFVDtBQUFBLElBQ0EsT0FBTztBQUFBLE1BQ04sUUFBUTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BT1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLFFBQ2QsUUFBUTtBQUFBLFVBQ1AsZ0JBQWdCO0FBQUEsVUFDaEIsZ0JBQWdCO0FBQUEsVUFDaEIsZ0JBQWdCO0FBQUEsVUFDaEIsYUFBYSxJQUFJO0FBQ2hCLGdCQUFJLEdBQUcsU0FBUyxjQUFjLEdBQUc7QUFDaEMsa0JBQUksQ0FBQyxDQUFDLGdCQUFnQixFQUFFLEtBQUssT0FBSyxHQUFHLFNBQVMsQ0FBQyxDQUFDLEdBQUc7QUFDbEQsb0JBQUksR0FBRyxTQUFTLFVBQVUsR0FBRztBQUM1QjtBQUFBLGdCQUNEO0FBRUEsdUJBQU8sR0FDTCxTQUFTLEVBQ1QsTUFBTSxlQUFlLEVBQUUsQ0FBQyxFQUN4QixRQUFRLFVBQVUsRUFBRSxFQUNwQixNQUFNLEdBQUcsRUFBRSxDQUFDO0FBQUEsY0FDZixPQUFPO0FBQ04sdUJBQU87QUFBQSxjQUNSO0FBQUEsWUFDRDtBQUFBLFVBQ0Q7QUFBQSxRQUNEO0FBQUEsTUFDRDtBQUFBLElBQ0Q7QUFBQSxFQUNEO0FBQ0Q7IiwKICAibmFtZXMiOiBbXQp9Cg==
