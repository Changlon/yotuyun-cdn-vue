<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索别名" />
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

<script lang="ts" name="yotuyun-amount-policy" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const type = [
	{ label: '原始结算', value: 'none' },
	{ label: '95跑量扣减', value: 'bandwith' },
	{ label: '固定单价', value: 'price' },
	{ label: '固定扣除收益', value: 'amount' },
	{ label: '自定义方案', value: 'custom' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '别名', prop: 'name', minWidth: 140 },
		{ label: 'ID', prop: 'id', minWidth: 140 },
		{ label: '方案类型', prop: 'type', minWidth: 120, dict: type },
		{ label: '95扣量比例', prop: 'reduceRatio', minWidth: 100 },
		{ label: '节点单价', prop: 'price', minWidth: 100 },
		{ label: '固定扣除', prop: 'amount', minWidth: 100 },
		{ label: '承诺收益', prop: 'promisePrice', minWidth: 100 },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '别名',
			prop: 'name',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '方案类型',
			prop: 'type',
			value: 'none',
			required: true,
			component: { name: 'el-radio-group', options: type }
		},
		{
			label: '95扣量比例',
			prop: 'reduceRatio',
			help: '仅 95跑量扣减 方案使用',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '节点单价',
			prop: 'price',
			help: '仅 固定单价 方案使用',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '固定扣除收益',
			prop: 'amount',
			help: '仅 固定扣除收益 方案使用',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '承诺收益',
			prop: 'promisePrice',
			help: '配合 自定义方案 使用',
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '自定义扣除方案',
			prop: 'customeFunc',
			help: '仅 自定义方案 使用，JS 函数',
			component: { name: 'el-input', props: { type: 'textarea', rows: 6 } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.amountPolicy }, app => {
	app.refresh();
});
</script>
