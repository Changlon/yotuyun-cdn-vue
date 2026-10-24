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

<script lang="ts" name="yotuyun-announcement" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '草稿', value: 0, type: 'info' },
	{ label: '已发布', value: 1, type: 'success' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '标题', prop: 'title', minWidth: 180, showOverflowTooltip: true },
		{
			label: '置顶',
			prop: 'isTop',
			minWidth: 80,
			dict: [
				{ label: '否', value: 0 },
				{ label: '是', value: 1, type: 'danger' }
			]
		},
		{
			label: '首页展示',
			prop: 'showOnHome',
			minWidth: 100,
			dict: [
				{ label: '否', value: 0 },
				{ label: '是', value: 1, type: 'success' }
			]
		},
		{
			label: '定向用户',
			prop: 'targetUserId',
			minWidth: 100,
			dict: [
				{ label: '全部', value: null },
				{ label: '指定用户', value: '指定' }
			]
		},
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '标题',
			prop: 'title',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '内容',
			prop: 'content',
			component: { name: 'el-input', props: { type: 'textarea', rows: 6 } }
		},
		{
			label: '是否置顶',
			prop: 'isTop',
			value: 0,
			component: {
				name: 'el-radio-group',
				options: [
					{ label: '否', value: 0 },
					{ label: '是', value: 1 }
				]
			}
		},
		{
			label: '首页展示',
			prop: 'showOnHome',
			value: 0,
			component: {
				name: 'el-radio-group',
				options: [
					{ label: '否', value: 0 },
					{ label: '是', value: 1 }
				]
			}
		},
		{
			label: '定向用户ID',
			prop: 'targetUserId',
			help: '留空表示所有人可见，填写用户ID表示仅该用户可见',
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

const Crud = useCrud({ service: service.yotuyun.announcement });
</script>
