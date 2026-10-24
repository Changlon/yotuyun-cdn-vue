<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索节点ID、描述" />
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

<script lang="ts" name="yotuyun-alert" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '异常消失', value: 0, type: 'success' },
	{ label: '异常存在', value: 1, type: 'danger' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '节点ID', prop: 'nodeID', minWidth: 150, showOverflowTooltip: true },
		{ label: '告警类型', prop: 'typeCn', minWidth: 120 },
		{ label: '描述', prop: 'desc', minWidth: 180, showOverflowTooltip: true },
		{ label: '建议操作', prop: 'suggest', minWidth: 180, showOverflowTooltip: true },
		{ label: '开始时间', prop: 'startTime', minWidth: 160 },
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '600px' },
	items: [
		{
			label: '节点ID',
			prop: 'nodeID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '告警类型',
			prop: 'type',
			value: 'on-out-line',
			component: { name: 'el-input' }
		},
		{
			label: '告警类型-中文',
			prop: 'typeCn',
			component: { name: 'el-input' }
		},
		{
			label: '描述',
			prop: 'desc',
			component: { name: 'el-input', props: { type: 'textarea', rows: 2 } }
		},
		{
			label: '建议操作',
			prop: 'suggest',
			component: { name: 'el-input', props: { type: 'textarea', rows: 2 } }
		},
		{
			label: '状态',
			prop: 'status',
			value: 1,
			component: { name: 'el-radio-group', options: status }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.alert });
</script>
