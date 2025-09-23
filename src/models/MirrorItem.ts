export interface IMirrorItem {
  id: string;
  name: string;
  size: number; // in bytes
  mime_type: string;
  files?: IMirrorItem[]; // for folders
}

export class MirrorItem implements IMirrorItem {
  id: string;
  name: string;
  size: number; // in bytes
  mime_type: string;
  files?: MirrorItem[]; // for folders

  constructor(data: IMirrorItem) {
    this.id = data.id;
    this.name = data.name;
    this.size = data.size;
    this.mime_type = data.mime_type;
    this.files = data.files?.map((file) => new MirrorItem(file));
  }
}
