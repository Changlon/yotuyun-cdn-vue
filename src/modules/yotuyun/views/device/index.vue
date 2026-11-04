<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索节点ID、设备ID、备注" />
		</cl-row>

		<cl-row>
			<cl-table ref="Table">
				<template #column-nodeID="{ scope }">
					<div style="font-size: 12px">
						{{ scope.row.nodeID }}
					</div>
					<div>
						<el-button
							link
							type="primary"
							size="small"
							@click="copyText(scope.row.nodeID)"
						>
							复制
						</el-button>
					</div>
				</template>

				<template #column-deviceID="{ scope }">
					<div style="font-size: 12px">
						{{ scope.row.deviceID }}
					</div>
					<div>
						<el-button
							link
							type="primary"
							size="small"
							@click="copyText(scope.row.deviceID)"
						>
							复制
						</el-button>
					</div>
				</template>
			</cl-table>
		</cl-row>

		<cl-row>
			<cl-flex1 />
			<cl-pagination />
		</cl-row>

		<cl-upsert ref="Upsert" />
	</cl-crud>
</template>

<script lang="ts" name="yotuyun-device" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { onBeforeMount, ref } from 'vue';
import { ElMessage } from 'element-plus';
import ApSelect from './components/ap-select.vue';

const { service } = useCool();

// 复制文本到剪贴板
function copyText(text: any) {
	const value = String(text ?? '');

	if (!value) {
		ElMessage.warning('内容为空');
		return;
	}

	// 优先使用 Clipboard API，非安全上下文下降级
	if (navigator.clipboard && window.isSecureContext) {
		navigator.clipboard
			.writeText(value)
			.then(() => ElMessage.success('复制成功'))
			.catch(() => fallbackCopy(value));
	} else {
		fallbackCopy(value);
	}
}

// 兼容降级方案
function fallbackCopy(text: string) {
	const textarea = document.createElement('textarea');
	textarea.value = text;
	textarea.style.position = 'fixed';
	textarea.style.left = '-9999px';
	document.body.appendChild(textarea);
	textarea.select();

	try {
		document.execCommand('copy');
		ElMessage.success('复制成功');
	} catch {
		ElMessage.error('复制失败');
	}

	document.body.removeChild(textarea);
}

async function queryImageOptions() {
	const response = await fetch(`https://ytlink.yotuyun.com/api/app/yotuyun/device/imageOptions`);
	const data = await response.json();
	if (data.code == 1000) {
		imageOptions.value = data.data;
	}
}

const imageOptions = ref([
	{
		label: '业务 Q',
		value: 'youtuyun-q'
	},
	{
		label: '业务 P',
		value: 'youtuyun-p'
	},
	{
		label: '业务 F',
		value: 'youtuyun-f'
	},
	{
		label: '业务 Z',
		value: 'youtuyun-z'
	},
	{
		label: '业务 XS',
		value: 'youtuyun-xs'
	},
	{
		label: '业务 Y',
		value: 'youtuyun-y'
	}
]);

const ap = ref<{ label: string; value: number | null }[]>([]);

const stage = [
	{ label: '待提交', value: 'bound', type: 'info' },
	{ label: '交付中', value: 'waitAudit', type: 'warning' },
	{ label: '验收未通过', value: 'auditFailed', type: 'danger' },
	{ label: '服务中', value: 'inService', type: 'success' },
	{ label: '已下线', value: 'offline', type: 'info' },
	{ label: '已清退', value: 'repelled', type: 'danger' }
];

const netStatus = [
	{ label: '在线', value: 'online', type: 'success' },
	{ label: '离线', value: 'outline', type: 'danger' }
];

const deviceStatus = [
	{ label: '健康', value: 'health', type: 'success' },
	{ label: '异常', value: 'warning', type: 'danger' },
	{ label: '清退', value: 'repelled', type: 'info' }
];

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '镜像', prop: 'image', minWidth: 100, dict: imageOptions.value },
		{ label: '在线状态', prop: 'netStatus', minWidth: 100, dict: netStatus },
		{ label: '节点ID', prop: 'nodeID', minWidth: 200, showOverflowTooltip: true },
		{ label: '设备ID', prop: 'deviceID', minWidth: 200, showOverflowTooltip: true },
		{ label: '业务状态', prop: 'stage', minWidth: 110, dict: stage },
		{ label: '用户ID', prop: 'userId', minWidth: 90 },
		{ label: '备注', prop: 'remark', minWidth: 110 },

		{ label: '运营商', prop: 'isp', minWidth: 80 },
		{ label: '地区', prop: 'city', minWidth: 100 },

		{ label: '运行状态', prop: 'deviceStatus', minWidth: 100, dict: deviceStatus },
		{ label: '累积收益', prop: 'totalIncome', minWidth: 100 },
		{
			label: '收益方案',
			prop: 'apId',
			minWidth: 100,
			component: {
				// 组件实例方式渲染，框架会自动注入 scope / prop / column 等参数
				vm: ApSelect,
				props: {
					// 传 ref，组件内部用 unref 读取，保证数据实时同步
					options: ap
				}
			}
		},
		{
			label: '业务单价',
			prop: 'bizPirce',
			minWidth: 100
		},
		{
			label: '是否删除',
			prop: 'isDel',
			minWidth: 100,
			component: {
				name: 'cl-switch'
			}
		},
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
			label: '设备ID',
			prop: 'deviceID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '用户ID',
			prop: 'userId',
			required: true,
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '镜像厂商',
			prop: 'image',
			component: { name: 'el-select', options: imageOptions }
		},
		{
			label: '省',
			prop: 'province',
			component: { name: 'el-input' }
		},
		{
			label: '市',
			prop: 'city',
			component: { name: 'el-input' }
		},
		{
			label: '运营商',
			prop: 'isp',
			component: { name: 'el-input' }
		},
		{
			label: '单条上行',
			prop: 'usbw',
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '线路数量',
			prop: 'bwNum',
			component: { name: 'el-input-number', props: { min: 0 } }
		},
		{
			label: '节点备注',
			prop: 'remark',
			component: { name: 'el-input', props: { type: 'textarea', rows: 2 } }
		},
		{
			label: '拨号类型',
			prop: 'dialType',
			component: {
				name: 'el-select',
				options: [
					{
						label: '固定公网多IP',
						value: 'staticNetCouple'
					},
					{
						label: '服务器拨号',
						value: 'serverDial'
					},
					{
						label: 'DHCP多IP',
						value: 'dhcpNetCouple'
					},
					{
						label: '固定公网单IP',
						value: 'staticNetSingle'
					},
					{
						label: 'DHCP单IP',
						value: 'dhcpNetSingle'
					},
					{
						label: '软路由',
						value: 'virtualRoute'
					}
				]
			}
		},
		{
			label: '网络类型',
			prop: 'natType',
			component: {
				name: 'el-select',
				options: [
					{
						label: '公网',
						value: 'public'
					},
					{
						label: 'nat1',
						value: 'full'
					},
					{
						label: 'nat2',
						value: 'restric'
					},
					{
						label: 'nat3',
						value: 'restricPort'
					},
					{
						label: 'nat4',
						value: 'symmetric'
					}
				]
			}
		},
		{
			label: '业务状态',
			prop: 'stage',
			value: 'bound',
			component: { name: 'el-select', options: stage }
		},
		{
			label: '网络状态',
			prop: 'netStatus',
			value: 'online',
			component: { name: 'el-select', options: netStatus }
		},
		{
			label: '运行状态',
			prop: 'deviceStatus',
			value: 'health',
			component: { name: 'el-select', options: deviceStatus }
		},
		{
			label: '累计收益',
			prop: 'totalIncome',
			component: { name: 'el-input-number' }
		},
		{
			label: '业务单价',
			prop: 'bizPrice',
			component: { name: 'el-input-number' }
		},
		{
			label: '收益方案',
			prop: 'apId',
			component: { name: 'el-select', options: ap }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.device }, app => {
	app.refresh();
});

onBeforeMount(() => {
	queryImageOptions();
	service.yotuyun.amountPolicy.list().then(list => {
		ap.value = list.map(item => {
			return {
				label: item.name,
				value: item.id
			};
		});

		ap.value.unshift({ label: '无扣量', value: null });
	});
});
</script>
