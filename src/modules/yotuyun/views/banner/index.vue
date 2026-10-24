<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索图片地址、链接" />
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

<script lang="ts" name="yotuyun-banner" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const options = {
	clickType: [
		{ label: '跳转链接', value: 'link' },
		{ label: '富文本弹窗', value: 'rich' }
	],
	status: [
		{ label: '下架', value: 0, type: 'info' },
		{ label: '上架', value: 1, type: 'success' }
	]
};

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{
			label: '图片',
			prop: 'imageUrl',
			minWidth: 120,
			component: { name: 'cl-image', props: { size: 60 } }
		},
		{
			label: '点击类型',
			prop: 'clickType',
			minWidth: 110,
			dict: options.clickType
		},
		{
			label: '跳转链接',
			prop: 'linkUrl',
			minWidth: 180,
			showOverflowTooltip: true
		},
		{
			label: '排序',
			prop: 'sort',
			minWidth: 80
		},
		{
			label: '状态',
			prop: 'status',
			minWidth: 100,
			dict: options.status
		},
		{
			label: '创建时间',
			prop: 'createTime',
			sortable: 'desc',
			minWidth: 160
		},
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '图片',
			prop: 'imageUrl',
			required: true,
			component: { name: 'cl-upload' }
		},
		{
			label: '点击类型',
			prop: 'clickType',
			value: 'link',
			required: true,
			component: { name: 'el-radio-group', options: options.clickType }
		},
		{
			label: '跳转链接',
			prop: 'linkUrl',
			help: '点击类型为「跳转链接」时生效',
			component: { name: 'el-input' }
		},
		{
			label: '富文本内容',
			prop: 'content',
			help: '点击类型为「富文本弹窗」时生效',
			component: { name: 'el-input', props: { type: 'textarea', rows: 4 } }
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
			component: { name: 'el-radio-group', options: options.status }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.banner }, app => {
	app.refresh();
});
</script>
