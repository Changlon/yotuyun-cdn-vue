<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索账单ID、节点ID、设备ID" />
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

<script lang="ts" name="yotuyun-bill" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const isBilling = [
	{ label: '出账完成', value: 0, type: 'success' },
	{ label: '正在出账', value: 1, type: 'warning' }
];

const isSettled = [
	{ label: '未结算', value: 0, type: 'warning' },
	{ label: '已结算', value: 1, type: 'success' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '账单ID', prop: 'billId', minWidth: 200, showOverflowTooltip: true },
		{ label: '节点ID', prop: 'nodeID', minWidth: 150, showOverflowTooltip: true },
		{ label: '设备ID', prop: 'deviceID', minWidth: 150, showOverflowTooltip: true },
		{ label: '日期', prop: 'date', minWidth: 110 },
		{ label: '镜像', prop: 'image', minWidth: 90 },
		{ label: '最终收益', prop: 'income', minWidth: 100 },
		{ label: '结算带宽', prop: 'tx', minWidth: 100 },
		{ label: 'SLA减扣', prop: 'slaAmount', minWidth: 100 },

		{ label: '原始收益', prop: 'originalAmount', minWidth: 100 },
		{ label: '原始带宽', prop: 'originalTx', minWidth: 100 },
		{
			label: 'SLA减扣原因',
			prop: 'slaReason',
			minWidth: 100,
			component: { name: 'cl-editor-preview' }
		},
		{ label: '利用率', prop: 'usageRate', minWidth: 90 },
		{ label: '出账状态', prop: 'isBilling', minWidth: 100, dict: isBilling },
		{ label: '结算状态', prop: 'isSettled', minWidth: 100, dict: isSettled },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '账单ID',
			prop: 'billId',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '节点ID',
			prop: 'nodeID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '设备ID',
			prop: 'deviceID',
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
			label: '镜像',
			prop: 'image',
			component: { name: 'el-input' }
		},
		{
			label: '原始带宽（G）',
			prop: 'originalTx',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '原始结算',
			prop: 'originalAmount',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '最终收益',
			prop: 'income',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '结算带宽',
			prop: 'tx',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: 'SLA减扣',
			prop: 'slaAmount',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{ label: 'SLA说明', prop: 'slaReason', minWidth: 100, component: { name: 'el-input' } },
		{
			label: '利用率',
			prop: 'usageRate',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '出账状态',
			prop: 'isBilling',
			value: 1,
			component: { name: 'el-radio-group', options: isBilling }
		},
		{
			label: '结算状态',
			prop: 'isSettled',
			value: 0,
			component: { name: 'el-radio-group', options: isSettled }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.bill }, app => {
	app.refresh();
});
</script>
