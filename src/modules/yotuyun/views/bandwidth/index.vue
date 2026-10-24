<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索节点ID" />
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

<script lang="ts" name="yotuyun-bandwidth" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '节点ID', prop: 'nodeID', minWidth: 160, showOverflowTooltip: true },
		{ label: '日期', prop: 'date', minWidth: 120 },
		{ label: '跑量数据', prop: 'data', minWidth: 200, showOverflowTooltip: true },
		{ label: '丢包数据', prop: 'loss', minWidth: 200, showOverflowTooltip: true },
		{ label: '重传数据', prop: 'retrans', minWidth: 200, showOverflowTooltip: true },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '节点ID',
			prop: 'nodeID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '日期',
			prop: 'date',
			component: {
				name: 'el-date-picker',
				props: { type: 'date', valueFormat: 'YYYY-MM-DD' }
			}
		},
		{
			label: '跑量数据',
			prop: 'data',
			help: 'JSON 格式：[{up,down,time}]',
			component: { name: 'el-input', props: { type: 'textarea', rows: 5 } }
		},
		{
			label: '丢包数据',
			prop: 'loss',
			help: 'JSON 格式：[{value,time}]',
			component: { name: 'el-input', props: { type: 'textarea', rows: 3 } }
		},
		{
			label: '重传数据',
			prop: 'retrans',
			help: 'JSON 格式：[{value,time}]',
			component: { name: 'el-input', props: { type: 'textarea', rows: 3 } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.bandwidth }, app => {
	app.refresh();
});
</script>
