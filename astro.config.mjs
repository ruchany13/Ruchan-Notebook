// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

export default defineConfig({
	site: 'https://www.ruchan.dev',
	integrations: [
		starlight({
			title: "Ruchan's Notebook",
			plugins: [starlightImageZoom()],
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				tr: { label: 'Türkçe', lang: 'tr' },
			},
			social: [
				{ icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/ruchany13' },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/ruchany13' },
				{ icon: 'instagram', label: 'Instagram', href: 'https://instagram.com/ruchany13' },
				{ icon: 'gitlab', label: 'GitLab', href: 'https://gitlab.com/ruchany13' },
			],
			sidebar: [
				{ label: 'Home', translations: { tr: 'Ana Sayfa' }, link: '/' },
				{
					label: 'Kubernetes',
					items: [
						'kubernetes/kubeadm',
						'kubernetes/sealed-secret',
						'kubernetes/learning-resources',
					],
				},
				{
					label: 'Docker',
					items: [
						'docker/nginx-load-balancer',
						'docker/passbolt-with-mariadb',
						{
							label: 'Image Registry',
							items: ['docker/image-registry', 'docker/private-registry'],
						},
					],
				},
				{
					label: 'PostgreSQL',
					items: ['postgresql/barman-setup', 'postgresql/barman-pitr', 'postgresql/barman-restore-remote'],
				},
				{ label: 'Projects', translations: { tr: 'Projeler' }, items: ['projects/tubitak'] },
			],
		}),
	],
});
