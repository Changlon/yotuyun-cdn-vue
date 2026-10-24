<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索标题" />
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

<script lang="ts" name="yotuyun-follow" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '下架', value: 0, type: 'info' },
	{ label: '上架', value: 1, type: 'success' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '标题', prop: 'title', minWidth: 140 },
		{ label: '描述', prop: 'desc', minWidth: 200, showOverflowTooltip: true },
		{
			label: '二维码',
			prop: 'qrcodeUrl',
			minWidth: 100,
			component: { name: 'cl-image', props: { size: 50 } }
		},
		{ label: '排序', prop: 'sort', minWidth: 80 },
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '600px' },
	items: [
		{
			label: '标题',
			prop: 'title',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '描述',
			prop: 'desc',
			component: { name: 'el-input', props: { type: 'textarea', rows: 3 } }
		},
		{
			label: '二维码图片',
			prop: 'qrcodeUrl',
			required: true,
			component: { name: 'cl-upload' }
		},
		{
			label: '排序',
			prop: 'sort',
			value: 0,
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '状态',
			prop: 'status',
			value: 1,
			component: { name: 'el-radio-group', options: status }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.follow });
</script>
