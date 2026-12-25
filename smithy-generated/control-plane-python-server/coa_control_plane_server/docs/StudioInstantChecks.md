# StudioInstantChecks

The structural checks of the draft's TBox.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**findings** | [**List[StudioFinding]**](StudioFinding.md) | At most 200 findings, errors first. | 
**counts** | [**StudioFindingCounts**](StudioFindingCounts.md) |  | 
**truncated** | **bool** | True when there were more than 200 findings. | 

## Example

```python
from coa_control_plane_server.models.studio_instant_checks import StudioInstantChecks

# TODO update the JSON string below
json = "{}"
# create an instance of StudioInstantChecks from a JSON string
studio_instant_checks_instance = StudioInstantChecks.from_json(json)
# print the JSON string representation of the object
print(StudioInstantChecks.to_json())

# convert the object into a dict
studio_instant_checks_dict = studio_instant_checks_instance.to_dict()
# create an instance of StudioInstantChecks from a dict
studio_instant_checks_from_dict = StudioInstantChecks.from_dict(studio_instant_checks_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


