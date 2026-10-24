<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索用户ID" />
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

<script lang="ts" name="yotuyun-withdrawal" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '审核中', value: 0, type: 'warning' },
	{ label: '已通过', value: 1, type: 'success' },
	{ label: '未通过', value: 2, type: 'danger' }
];

const withdrawalType = [
	{ label: '个人账户', value: 'private' },
	{ label: '公司账户', value: 'public' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '用户ID', prop: 'userId', minWidth: 90 },
		{ label: '提现类型', prop: 'withdrawalType', minWidth: 100, dict: withdrawalType },
		{ label: '提现金额', prop: 'amount', minWidth: 110 },
		{ label: '开票金额', prop: 'rateAmount', minWidth: 110 },
		{ label: '到账金额', prop: 'payAmount', minWidth: 110 },
		{ label: '手续费率', prop: 'handRate', minWidth: 90 },
		{ label: '发票税率', prop: 'taxRate', minWidth: 90 },
		{ label: '日期', prop: 'date', minWidth: 110 },
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '拒绝原因', prop: 'rejectReason', minWidth: 150, showOverflowTooltip: true },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '600px' },
	items: [
		{
			label: '用户ID',
			prop: 'userId',
			required: true,
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '提现类型',
			prop: 'withdrawalType',
			value: 'private',
			component: { name: 'el-radio-group', options: withdrawalType }
		},
		{
			label: '提现金额',
			prop: 'amount',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '到账金额',
			prop: 'payAmount',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '发票PDF',
			prop: 'invoiceUrl',
			component: { name: 'cl-upload' }
		},
		{
			label: '状态',
			prop: 'status',
			value: 0,
			component: { name: 'el-radio-group', options: status }
		},
		{
			label: '拒绝原因',
			prop: 'rejectReason',
			component: { name: 'el-input', props: { type: 'textarea', rows: 2 } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.withdrawal }, app => {
	app.refresh();
});
</script>
