# StudioTurn

An assistant turn: one message and the work on it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**turn_id** | **str** | Turn id. | 
**status** | [**StudioTurnStatus**](StudioTurnStatus.md) |  | 
**author** | **str** | Who sent the message. | [optional] 
**started_at** | **str** | When it started. | [optional] 
**ended_at** | **str** | When it ended; absent while it runs. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_turn import StudioTurn

# TODO update the JSON string below
json = "{}"
# create an instance of StudioTurn from a JSON string
studio_turn_instance = StudioTurn.from_json(json)
# print the JSON string representation of the object
print(StudioTurn.to_json())

# convert the object into a dict
studio_turn_dict = studio_turn_instance.to_dict()
# create an instance of StudioTurn from a dict
studio_turn_from_dict = StudioTurn.from_dict(studio_turn_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


