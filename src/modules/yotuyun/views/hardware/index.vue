<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索节点ID、操作系统、CPU" />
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

<script lang="ts" name="yotuyun-hardware" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '节点ID', prop: 'nodeID', minWidth: 150, showOverflowTooltip: true },
		{ label: '操作系统', prop: 'os', minWidth: 180, showOverflowTooltip: true },
		{ label: '芯片类型', prop: 'arch', minWidth: 140 },
		{ label: 'CPU', prop: 'cpu', minWidth: 160, showOverflowTooltip: true },
		{ label: '内存', prop: 'memory', minWidth: 120 },
		{ label: '存储', prop: 'storage', minWidth: 120 },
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
			label: '操作系统',
			prop: 'os',
			component: { name: 'el-input' }
		},
		{
			label: '芯片类型',
			prop: 'arch',
			component: { name: 'el-input' }
		},
		{
			label: 'CPU详情',
			prop: 'cpu',
			component: { name: 'el-input' }
		},
		{
			label: '内存详情',
			prop: 'memory',
			component: { name: 'el-input' }
		},
		{
			label: '存储详情',
			prop: 'storage',
			component: { name: 'el-input' }
		},
		{
			label: '磁盘详情',
			prop: 'disks',
			help: 'JSON 格式的磁盘列表',
			component: { name: 'el-input', props: { type: 'textarea', rows: 6 } }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.hardware });
</script>
