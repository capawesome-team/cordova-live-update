package io.capawesome.cordova.plugins.liveupdate.classes.options;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import org.json.JSONException;
import org.json.JSONObject;

public class DownloadLatestBundleOptions {

    @Nullable
    private final String channel;

    public DownloadLatestBundleOptions(@NonNull JSONObject options) throws JSONException {
        this.channel = options.isNull("channel") ? null : options.optString("channel", null);
    }

    @Nullable
    public String getChannel() {
        return channel;
    }
}
