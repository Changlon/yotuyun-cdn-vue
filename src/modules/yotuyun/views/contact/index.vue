<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索二维码地址、介绍" />
		</cl-row>

		<cl-row>
			<cl-table ref="Table" />
		</cl-row>

		<cl-row>
			<cl-flex1 />
			<cl-pagination />
		</cl-row>

		<cl-upsert ref="Upsert" />
	</cl-crud>
</template>

<script lang="ts" name="yotuyun-contact" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{
			label: '二维码',
			prop: 'qrcodeUrl',
			minWidth: 100,
			component: { name: 'cl-image', props: { size: 50 } }
		},
		{
			label: '介绍',
			prop: 'intro',
			minWidth: 200,
			showOverflowTooltip: true
		},
		{ label: '权重', prop: 'weight', minWidth: 80 },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '600px' },
	items: [
		{
			label: '二维码图片',
			prop: 'qrcodeUrl',
			required: true,
			component: { name: 'cl-upload' }
		},
		{
			label: '介绍',
			prop: 'intro',
			component: { name: 'el-input', props: { type: 'textarea', rows: 3 } }
		},
		{
			label: '权重',
			prop: 'weight',
			value: 1,
			help: '1-10，越高被随机选中的概率越高',
			component: { name: 'el-input-number', props: { min: 1, max: 10 } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.contact }, app => {
	app.refresh();
});
</script>
