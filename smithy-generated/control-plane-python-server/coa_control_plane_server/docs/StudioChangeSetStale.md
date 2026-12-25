# StudioChangeSetStale

Why a change set no longer applies to a newer revision of the draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | The revision it was tried on. | 
**message** | **str** | What failed. | 
**op_index** | **float** | Index of the op that failed. | 

## Example

```python
from coa_control_plane_server.models.studio_change_set_stale import StudioChangeSetStale

# TODO update the JSON string below
json = "{}"
# create an instance of StudioChangeSetStale from a JSON string
studio_change_set_stale_instance = StudioChangeSetStale.from_json(json)
# print the JSON string representation of the object
print(StudioChangeSetStale.to_json())

# convert the object into a dict
studio_change_set_stale_dict = studio_change_set_stale_instance.to_dict()
# create an instance of StudioChangeSetStale from a dict
studio_change_set_stale_from_dict = StudioChangeSetStale.from_dict(studio_change_set_stale_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


