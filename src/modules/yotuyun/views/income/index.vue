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

<script lang="ts" name="yotuyun-income" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '用户ID', prop: 'userId', minWidth: 100 },
		{ label: '收益', prop: 'income', minWidth: 120 },
		{ label: '日期', prop: 'date', minWidth: 120 },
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
			label: '收益',
			prop: 'income',
			required: true,
			component: { name: 'el-input-number', props: { min: 0, precision: 2 } }
		},
		{
			label: '日期',
			prop: 'date',
			component: { name: 'el-date-picker', props: { type: 'date', valueFormat: 'YYYY-MM-DD' } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.income });
</script>
