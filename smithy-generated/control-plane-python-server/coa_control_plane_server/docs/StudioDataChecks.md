# StudioDataChecks

The draft compared with the data outside it; each section is best effort.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tables** | [**StudioTablesCheck**](StudioTablesCheck.md) |  | 
**metrics** | [**StudioMetricsCheck**](StudioMetricsCheck.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_data_checks import StudioDataChecks

# TODO update the JSON string below
json = "{}"
# create an instance of StudioDataChecks from a JSON string
studio_data_checks_instance = StudioDataChecks.from_json(json)
# print the JSON string representation of the object
print(StudioDataChecks.to_json())

# convert the object into a dict
studio_data_checks_dict = studio_data_checks_instance.to_dict()
# create an instance of StudioDataChecks from a dict
studio_data_checks_from_dict = StudioDataChecks.from_dict(studio_data_checks_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


