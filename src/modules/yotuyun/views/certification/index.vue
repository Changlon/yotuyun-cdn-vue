<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索姓名、企业名称、身份证号" />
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

<script lang="ts" name="yotuyun-certification" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '待审核', value: 0, type: 'warning' },
	{ label: '已通过', value: 1, type: 'success' },
	{ label: '未通过', value: 2, type: 'danger' }
];

const type = [
	{ label: '个人', value: 'private' },
	{ label: '企业', value: 'public' }
];

const billingCycle = [
	{ label: '月结算', value: 1 },
	{ label: '周结算', value: 7 }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '用户ID', prop: 'userId', minWidth: 90 },
		{ label: '认证类型', prop: 'type', minWidth: 100, dict: type },
		{
			label: '姓名/企业',
			prop: 'p_realName',
			minWidth: 140,
			formatter: (row: any) => row.p_realName || row.e_companyName || '-'
		},

		{
			label: '银行卡号/企业账户',
			prop: 'p_bankCardNumber',
			minWidth: 150,
			formatter: (row: any) => row.p_bankCardNumber || row.e_account || '-'
		},
		{
			label: '身份证件/营业职照',
			prop: 'p_idcardFront',
			minWidth: 120,
			formatter: (row: any) => row.p_idcardNumber || row.e_businessLicense || '-',

			component: { name: 'cl-image' }
		},
		{
			label: '身份证号/统一信用代码',
			prop: 'p_idcardNumber',
			minWidth: 150,
			formatter: (row: any) => row.p_idcardNumber || row.e_creditCode || '-'
		},
		{
			label: '手机号',
			prop: 'p_bankPhoneNumber',
			minWidth: 120,
			formatter: (row: any) => row.p_bankPhoneNumber || row.e_legalPersonPhoneNumber || '-'
		},

		{ label: '结算周期', prop: 'billingCycle', minWidth: 90, dict: billingCycle },
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '拒绝原因', prop: 'rejectReason', minWidth: 150, showOverflowTooltip: true },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '用户ID',
			prop: 'userId',
			required: true,
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '认证类型',
			prop: 'type',
			value: 'private',
			component: { name: 'el-radio-group', options: type }
		},
		{
			label: '结算周期',
			prop: 'billingCycle',
			value: 1,
			component: { name: 'el-radio-group', options: billingCycle }
		},
		{
			label: '真实姓名',
			prop: 'p_realName',
			component: { name: 'el-input' }
		},
		{
			label: '身份证号',
			prop: 'p_idcardNumber',
			component: { name: 'el-input' }
		},
		{
			label: '企业名称',
			prop: 'e_companyName',
			component: { name: 'el-input' }
		},
		{
			label: '统一信用代码',
			prop: 'e_creditCode',
			component: { name: 'el-input' }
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

const Crud = useCrud({ service: service.yotuyun.certification }, app => {
	app.refresh();
});
</script>
