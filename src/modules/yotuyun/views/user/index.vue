<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索昵称、手机号、16进制ID" />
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

<script lang="ts" name="yotuyun-user" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const status = [
	{ label: '禁用', value: 0, type: 'danger' },
	{ label: '正常', value: 1, type: 'success' },
	{ label: '已注销', value: 2, type: 'info' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{
			label: '头像',
			prop: 'avatarUrl',
			minWidth: 80,
			component: { name: 'cl-avatar', props: { size: 40 } }
		},
		{ label: 'ID', prop: 'id', minWidth: 130 },
		{ label: '昵称', prop: 'nickName', minWidth: 130 },
		{ label: '手机号', prop: 'phone', minWidth: 130 },
		{ label: '16进制ID', prop: 'user_hex_id', minWidth: 130 },
		{ label: '注册地区', prop: 'region', minWidth: 120 },
		{ label: '状态', prop: 'status', minWidth: 100, dict: status },
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '600px' },
	items: [
		{
			label: '头像',
			prop: 'avatarUrl',
			component: { name: 'cl-upload' }
		},
		{
			label: '昵称',
			prop: 'nickName',
			component: { name: 'el-input' }
		},
		{
			label: '手机号',
			prop: 'phone',
			component: { name: 'el-input', props: { maxlength: 11 } }
		},
		{
			label: '状态',
			prop: 'status',
			value: 1,
			component: { name: 'el-radio-group', options: status }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.user }, app => {
	app.refresh();
});
</script>
