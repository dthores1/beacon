export type HomeMode = 'home' | 'away' | 'night' | 'vacation';
export type SecurityStatus = 'secure' | 'partial' | 'triggered' | 'disarmed';

export interface LiveCamera {
  id: string;
  deviceId: string;
  name: string;
  room: string;
  status: 'online' | 'offline';
  motion: boolean;
  recording: boolean;
  lastMotion?: string;
}

export interface Sensor {
  id: string;
  name: string;
  type: 'door' | 'window' | 'motion' | 'glass';
  state: 'closed' | 'open' | 'idle' | 'triggered';
  battery?: number;
  room: string;
}

export interface LiveEvent {
  id: string;
  type: 'motion' | 'entry' | 'arrival' | 'alarm' | 'mode' | 'camera';
  title: string;
  location?: string;
  time: string;
  timestamp: number;
}

export const homeModes: {
  value: HomeMode;
  label: string;
  description: string;
}[] = [
{
  value: 'home',
  label: 'Home',
  description: 'Interior sensors off, perimeter on'
},
{
  value: 'away',
  label: 'Away',
  description: 'All sensors active, full coverage'
},
{
  value: 'night',
  label: 'Night',
  description: 'Perimeter armed, motion paused upstairs'
},
{
  value: 'vacation',
  label: 'Vacation',
  description: 'Maximum security, simulated presence'
}];


export const mockCameras: LiveCamera[] = [
{
  id: 'cam1',
  deviceId: 'd1',
  name: 'Front Door Camera',
  room: 'Front Yard',
  status: 'offline',
  motion: false,
  recording: false
},
{
  id: 'cam2',
  deviceId: 'd15',
  name: 'Driveway Camera',
  room: 'Front Yard',
  status: 'online',
  motion: true,
  recording: true,
  lastMotion: '12s ago'
},
{
  id: 'cam3',
  deviceId: 'd2',
  name: 'Garage Camera',
  room: 'Garage',
  status: 'online',
  motion: false,
  recording: true
},
{
  id: 'cam4',
  deviceId: 'd10',
  name: 'Backyard Camera',
  room: 'Backyard',
  status: 'online',
  motion: false,
  recording: true,
  lastMotion: '8m ago'
},
{
  id: 'cam5',
  deviceId: 'd7',
  name: 'Hallway Camera',
  room: 'Upstairs Hallway',
  status: 'offline',
  motion: false,
  recording: false
}];


export const mockSensors: Sensor[] = [
{
  id: 's1',
  name: 'Front Door',
  type: 'door',
  state: 'closed',
  battery: 78,
  room: 'Front Yard'
},
{
  id: 's2',
  name: 'Back Door',
  type: 'door',
  state: 'closed',
  battery: 64,
  room: 'Backyard'
},
{
  id: 's3',
  name: 'Garage Door',
  type: 'door',
  state: 'closed',
  battery: 89,
  room: 'Garage'
},
{
  id: 's4',
  name: 'Kitchen Window',
  type: 'window',
  state: 'open',
  battery: 45,
  room: 'Kitchen'
},
{
  id: 's5',
  name: 'Living Room Window',
  type: 'window',
  state: 'closed',
  battery: 72,
  room: 'Living Room'
},
{
  id: 's6',
  name: 'Bedroom Window',
  type: 'window',
  state: 'closed',
  battery: 81,
  room: 'Bedroom'
},
{
  id: 's7',
  name: 'Hallway Motion',
  type: 'motion',
  state: 'idle',
  battery: 56,
  room: 'Upstairs Hallway'
}];


export const mockLiveEvents: LiveEvent[] = [
{
  id: 'le1',
  type: 'motion',
  title: 'Motion detected at Driveway',
  location: 'Front Yard',
  time: '12s ago',
  timestamp: 12
},
{
  id: 'le2',
  type: 'arrival',
  title: 'Sarah arrived home',
  time: '4m ago',
  timestamp: 240
},
{
  id: 'le3',
  type: 'entry',
  title: 'Front Door unlocked',
  location: 'Front Yard',
  time: '4m ago',
  timestamp: 245
},
{
  id: 'le4',
  type: 'camera',
  title: 'Backyard motion captured',
  location: 'Backyard',
  time: '8m ago',
  timestamp: 480
},
{
  id: 'le5',
  type: 'mode',
  title: 'Mode changed to Home',
  time: '4m ago',
  timestamp: 250
},
{
  id: 'le6',
  type: 'entry',
  title: 'Kitchen Window opened',
  location: 'Kitchen',
  time: '32m ago',
  timestamp: 1920
},
{
  id: 'le7',
  type: 'motion',
  title: 'Driveway motion captured',
  location: 'Front Yard',
  time: '1h ago',
  timestamp: 3600
}];