
    export type RemoteKeys = 'remote3/Module' | 'remote3/RemoteButton';
    type PackageType<T> = T extends 'remote3/RemoteButton' ? typeof import('remote3/RemoteButton') :T extends 'remote3/Module' ? typeof import('remote3/Module') :any;