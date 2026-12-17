package com.brightforth.messenger.services;

import com.brightforth.messenger.models.enums.RecordingStorageMode;
import com.brightforth.messenger.config.CallProperties;
import com.brightforth.messenger.config.StorageProperties;
import com.brightforth.messenger.dto.request.StorageRecordingsRequest;
import com.brightforth.messenger.dto.response.StorageCheckResponse;
import com.brightforth.messenger.dto.response.StorageSettingsResponse;
import com.brightforth.messenger.models.StorageSettings;
import com.brightforth.messenger.exceptions.HttpStatusException;
import com.brightforth.messenger.services.storage.FolderBrowser;
import com.brightforth.messenger.services.storage.RecordingStorage;
import com.brightforth.messenger.models.StorageLocation;
import com.brightforth.messenger.models.enums.StorageMode;
import org.springframework.stereotype.Service;

import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * The administrators' storage screen: what is in use now, where it comes from (.env or the dashboard), whether it works, and
 * the changes an administrator can make. The rules themselves are in {@link StorageSettingsService}.
 */
@Service
public class StorageAdminService {

    private final StorageSettingsService settings;
    private final RecordingStorage recordingStorage;
    private final StorageProperties props;
    private final CallProperties callProps;

    public StorageAdminService(StorageSettingsService settings, RecordingStorage recordingStorage,
                               StorageProperties props, CallProperties callProps) {
        this.settings = settings;
        this.recordingStorage = recordingStorage;
        this.props = props;
        this.callProps = callProps;
    }

    public StorageSettingsResponse view() {
        return new StorageSettingsResponse(
                settings.allowedRoots().stream().map(Path::toString).toList(),
                attachmentsView(),
                recordingsView());
    }

    private StorageSettingsResponse.Attachments attachmentsView() {
        StorageLocation location = settings.attachmentsLocation();
        StorageCheckResponse status = settings.status(location);
        StorageSettingsResponse.Env env = new StorageSettingsResponse.Env(
                props.getMode().name(),
                nullToEmpty(props.getRoot()),
                nullToEmpty(props.getNetwork().getMountPath()),
                nullToEmpty(props.getNetwork().getDirectory()),
                props.getNetwork().isRequireMount());

        StorageSettings.Attachments saved = settings.settings().getAttachments();
        boolean dashboard = location.fromDashboard() && saved != null;
        return new StorageSettingsResponse.Attachments(
                dashboard ? "DASHBOARD" : "ENV",
                location.mode().name(),
                dashboard ? nullToEmpty(saved.getRoot()) : env.root(),
                dashboard ? nullToEmpty(saved.getNetworkMountPath()) : env.networkMountPath(),
                dashboard ? nullToEmpty(saved.getNetworkDirectory()) : env.networkDirectory(),
                dashboard ? saved.isNetworkRequireMount() : env.networkRequireMount(),
                location.base().toString(),
                status.ok(),
                status.problem(),
                status.freeMb(),
                env);
    }

    private StorageSettingsResponse.Recordings recordingsView() {
        RecordingStorage.Status status = recordingStorage.status();
        String shared;
        try {
            shared = recordingStorage.root().toString();
        } catch (IllegalStateException e) {
            shared = "";
        }
        return new StorageSettingsResponse.Recordings(
                settings.recordingsFromDashboard() ? "DASHBOARD" : "ENV",
                callProps.getRecordingsMode() == RecordingStorageMode.NETWORK ? StorageMode.NETWORK.name() : StorageMode.LOCAL.name(),
                shared,
                settings.recordingsSubfolder(),
                settings.recordingsMinFreeMb(),
                callProps.getRecordingsMinFreeMb(),
                recordingStorage.location(),
                status.ready(),
                status.problem(),
                status.freeMb());
    }

    // ============================================================ folder picker

    /**
     * The folders the picker may show: the allowed roots, and the folder the recorder writes to, because that is where the
     * recordings folder is chosen.
     */
    private List<Path> browsableRoots() {
        List<Path> roots = new ArrayList<>(settings.allowedRoots());
        try {
            Path recorder = recordingStorage.root();
            if (!roots.contains(recorder)) roots.add(recorder);
        } catch (IllegalStateException ignored) {
            // the recorder folder is not set in .env, so there is nothing to add
        }
        return roots;
    }

    /** The folders inside {@code path}, or the folders an administrator may choose from when it is blank. */
    public FolderBrowser.Listing browse(String path) {
        try {
            return FolderBrowser.list(path, browsableRoots());
        } catch (IllegalArgumentException e) {
            throw HttpStatusException.badRequest(e.getMessage());
        }
    }

    public FolderBrowser.Listing createFolder(String parent, String name) {
        try {
            return FolderBrowser.create(parent, name, browsableRoots());
        } catch (IllegalArgumentException e) {
            throw HttpStatusException.badRequest(e.getMessage());
        }
    }

    // ============================================================ recordings

    public StorageCheckResponse checkRecordings(StorageRecordingsRequest request) {
        StorageCheckResponse folder = recordingStorage.tryFolder(request == null ? "" : request.subfolder());
        if (!folder.ok()) return folder;
        String limit = limitProblem(request == null ? null : request.minFreeMb());
        return limit == null ? folder : new StorageCheckResponse(false, limit, folder.location(), folder.freeMb());
    }

    public StorageSettingsResponse saveRecordings(StorageRecordingsRequest request, String adminId) {
        StorageCheckResponse check = checkRecordings(request);
        if (!check.ok()) throw HttpStatusException.badRequest(check.problem());
        int min = request.minFreeMb() == null ? settings.recordingsMinFreeMb() : request.minFreeMb();
        settings.saveRecordings(request.subfolder(), min, adminId);
        recordingStorage.refresh();
        return view();
    }

    public StorageSettingsResponse resetRecordings(String adminId) {
        settings.resetRecordings(adminId);
        recordingStorage.refresh();
        return view();
    }

    private static String limitProblem(Integer minFreeMb) {
        if (minFreeMb == null) return null;
        if (minFreeMb < 0 || minFreeMb > 10_000_000) return "The free space limit must be between 0 and 10000000 MB";
        return null;
    }

    private static String nullToEmpty(String s) {
        return s == null ? "" : s;
    }
}
