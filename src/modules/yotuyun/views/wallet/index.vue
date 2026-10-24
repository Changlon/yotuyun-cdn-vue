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

<script lang="ts" name="yotuyun-wallet" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const withdrawEnabled = [
	{ label: '不可提现', value: 0, type: 'warning' },
	{ label: '可提现', value: 1, type: 'success' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '用户ID', prop: 'userId', minWidth: 100 },
		{ label: '余额', prop: 'totalBalance', minWidth: 120 },
		{ label: '累计收益', prop: 'totalIncome', minWidth: 120 },
		{ label: '总提现', prop: 'withdrawalAmount', minWidth: 120 },
		{
			label: '提现开关',
			prop: 'withdrawEnabled',
			minWidth: 100,
			dict: withdrawEnabled
		},
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '500px' },
	items: [
		{
			label: '用户ID',
			prop: 'userId',
			required: true,
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '余额',
			prop: 'totalBalance',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '累计收益',
			prop: 'totalIncome',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '总提现',
			prop: 'withdrawalAmount',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '提现开关',
			prop: 'withdrawEnabled',
			value: 0,
			component: { name: 'el-radio-group', options: withdrawEnabled }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.wallet }, app => {
	app.refresh();
});
</script>
