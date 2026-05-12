export type DeviceType =
'camera' |
'doorbell' |
'lock' |
'tv' |
'speaker' |
'mesh_node' |
'thermostat';
export type DeviceStatus = 'online' | 'offline' | 'unstable';

export interface Device {
  id: string;
  name: string;
  room: string;
  type: DeviceType;
  status: DeviceStatus;
  signal: number; // dBm
  battery?: number; // percentage
  firmware: string;
  lastSeen: string;
  ip: string;
  mac: string;
  parentId?: string; // For dependency tracking
}

export const mockDevices: Device[] = [
{
  id: 'd1',
  name: 'Front Door Camera',
  room: 'Front Yard',
  type: 'camera',
  status: 'offline',
  signal: -85,
  battery: 12,
  firmware: 'v2.4.1',
  lastSeen: '4 mins ago',
  ip: '192.168.1.101',
  mac: '00:1A:2B:3C:4D:5E'
},
{
  id: 'd2',
  name: 'Garage Camera',
  room: 'Garage',
  type: 'camera',
  status: 'online',
  signal: -65,
  battery: 88,
  firmware: 'v2.4.2',
  lastSeen: 'Just now',
  ip: '192.168.1.102',
  mac: '00:1A:2B:3C:4D:5F'
},
{
  id: 'd3',
  name: 'Living Room TV',
  room: 'Living Room',
  type: 'tv',
  status: 'online',
  signal: -50,
  firmware: 'v1.0.9',
  lastSeen: 'Just now',
  ip: '192.168.1.103',
  mac: '00:1A:2B:3C:4D:60'
},
{
  id: 'd4',
  name: 'Kitchen Speaker',
  room: 'Kitchen',
  type: 'speaker',
  status: 'online',
  signal: -55,
  firmware: 'v3.1.0',
  lastSeen: 'Just now',
  ip: '192.168.1.104',
  mac: '00:1A:2B:3C:4D:61'
},
{
  id: 'd5',
  name: 'Front Door Lock',
  room: 'Front Yard',
  type: 'lock',
  status: 'online',
  signal: -70,
  battery: 45,
  firmware: 'v1.2.0',
  lastSeen: 'Just now',
  ip: '192.168.1.105',
  mac: '00:1A:2B:3C:4D:62'
},
{
  id: 'd6',
  name: 'Mesh Node Upstairs',
  room: 'Upstairs Hallway',
  type: 'mesh_node',
  status: 'offline',
  signal: -90,
  firmware: 'v4.0.1',
  lastSeen: '4 mins ago',
  ip: '192.168.1.2',
  mac: '00:1A:2B:3C:4D:63'
},
{
  id: 'd7',
  name: 'Hallway Camera',
  room: 'Upstairs Hallway',
  type: 'camera',
  status: 'offline',
  signal: -88,
  battery: 90,
  firmware: 'v2.4.2',
  lastSeen: '4 mins ago',
  ip: '192.168.1.106',
  mac: '00:1A:2B:3C:4D:64',
  parentId: 'd6'
},
{
  id: 'd8',
  name: 'Bedroom TV',
  room: 'Bedroom',
  type: 'tv',
  status: 'offline',
  signal: -85,
  firmware: 'v1.0.9',
  lastSeen: '4 mins ago',
  ip: '192.168.1.107',
  mac: '00:1A:2B:3C:4D:65',
  parentId: 'd6'
},
{
  id: 'd9',
  name: 'Office Speaker',
  room: 'Office',
  type: 'speaker',
  status: 'offline',
  signal: -87,
  firmware: 'v3.1.0',
  lastSeen: '4 mins ago',
  ip: '192.168.1.108',
  mac: '00:1A:2B:3C:4D:66',
  parentId: 'd6'
},
{
  id: 'd10',
  name: 'Backyard Camera',
  room: 'Backyard',
  type: 'camera',
  status: 'unstable',
  signal: -78,
  battery: 34,
  firmware: 'v2.4.1',
  lastSeen: '1 min ago',
  ip: '192.168.1.109',
  mac: '00:1A:2B:3C:4D:67'
},
{
  id: 'd11',
  name: 'Thermostat',
  room: 'Living Room',
  type: 'thermostat',
  status: 'online',
  signal: -45,
  battery: 95,
  firmware: 'v1.1.1',
  lastSeen: 'Just now',
  ip: '192.168.1.110',
  mac: '00:1A:2B:3C:4D:68'
},
{
  id: 'd12',
  name: 'Main Router',
  room: 'Living Room',
  type: 'mesh_node',
  status: 'online',
  signal: -30,
  firmware: 'v4.0.1',
  lastSeen: 'Just now',
  ip: '192.168.1.1',
  mac: '00:1A:2B:3C:4D:69'
},
{
  id: 'd13',
  name: 'Kids Room Speaker',
  room: 'Bedroom',
  type: 'speaker',
  status: 'online',
  signal: -60,
  firmware: 'v3.1.0',
  lastSeen: 'Just now',
  ip: '192.168.1.111',
  mac: '00:1A:2B:3C:4D:70'
},
{
  id: 'd14',
  name: 'Side Door Lock',
  room: 'Garage',
  type: 'lock',
  status: 'online',
  signal: -68,
  battery: 60,
  firmware: 'v1.2.0',
  lastSeen: 'Just now',
  ip: '192.168.1.112',
  mac: '00:1A:2B:3C:4D:71'
},
{
  id: 'd15',
  name: 'Driveway Camera',
  room: 'Front Yard',
  type: 'camera',
  status: 'online',
  signal: -72,
  battery: 80,
  firmware: 'v2.4.2',
  lastSeen: 'Just now',
  ip: '192.168.1.113',
  mac: '00:1A:2B:3C:4D:72'
}];


export const mockAlerts = [
{
  id: 'a1',
  title: 'Mesh Node Upstairs offline',
  description: '4 dependent devices are unreachable.',
  severity: 'critical',
  time: '4 mins ago'
},
{
  id: 'a2',
  title: 'Front Door Camera offline',
  description: 'Device stopped responding to pings.',
  severity: 'critical',
  time: '4 mins ago'
},
{
  id: 'a3',
  title: 'New login detected',
  description: 'Chrome on Windows (192.168.1.45)',
  severity: 'warning',
  time: '22 mins ago'
},
{
  id: 'a4',
  title: 'Backyard Camera signal weak',
  description: 'Signal dropped to -78 dBm. Connection unstable.',
  severity: 'warning',
  time: '1 hour ago'
}];


export const mockRooms = [
{ name: 'Living Room', deviceCount: 3, offlineCount: 0, alertCount: 0 },
{ name: 'Front Yard', deviceCount: 3, offlineCount: 1, alertCount: 1 },
{ name: 'Upstairs Hallway', deviceCount: 2, offlineCount: 2, alertCount: 1 },
{ name: 'Kitchen', deviceCount: 1, offlineCount: 0, alertCount: 0 },
{ name: 'Bedroom', deviceCount: 2, offlineCount: 1, alertCount: 0 },
{ name: 'Office', deviceCount: 1, offlineCount: 1, alertCount: 0 },
{ name: 'Garage', deviceCount: 2, offlineCount: 0, alertCount: 0 },
{ name: 'Backyard', deviceCount: 1, offlineCount: 0, alertCount: 1 }];


export const mockSecurityEvents = [
{
  id: 's1',
  event: 'New iPhone signed in',
  user: 'Alex',
  time: '2 hours ago',
  type: 'login'
},
{
  id: 's2',
  event: 'Front Door Camera viewed remotely',
  user: 'Sarah',
  time: '5 hours ago',
  type: 'access'
},
{
  id: 's3',
  event: 'Guest access expired',
  user: 'Dog Walker',
  time: '1 day ago',
  type: 'permission'
},
{
  id: 's4',
  event: 'Failed login attempt detected',
  user: 'Unknown',
  time: '2 days ago',
  type: 'alert'
},
{
  id: 's5',
  event: 'New automation created',
  user: 'Alex',
  time: '3 days ago',
  type: 'system'
}];


export const mockSessions = [
{
  id: 'ses1',
  device: 'iPhone 14 Pro',
  location: 'San Francisco, CA',
  active: true,
  lastSeen: 'Active now',
  ip: '104.28.10.1'
},
{
  id: 'ses2',
  device: 'Chrome on Mac',
  location: 'San Francisco, CA',
  active: false,
  lastSeen: '2 hours ago',
  ip: '104.28.10.1'
},
{
  id: 'ses3',
  device: 'Chrome on Windows',
  location: 'San Jose, CA',
  active: false,
  lastSeen: '22 mins ago',
  ip: '192.168.1.45'
}];