// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {withDatabase, withObservables} from '@nozbe/watermelondb/react';

import {observeCurrentChannelId} from '@queries/servers/system';

import {DialogRouter} from './dialog_router';

import type {WithDatabaseArgs} from '@typings/database/database';

const enhanced = withObservables([], ({database}: WithDatabaseArgs) => ({
    channelId: observeCurrentChannelId(database),
}));

export default withDatabase(enhanced(DialogRouter));
